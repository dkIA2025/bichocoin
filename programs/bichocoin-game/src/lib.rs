use anchor_lang::prelude::*;
use anchor_lang::system_program::{transfer, Transfer};
use solana_program::hash::{hash, Hash};

declare_id!("G4yru3VM6FL8roMxaLQtFJaqYDmn1PNne9Jj3YJnxGqq");

/// Phase do round: Commit (apostas abertas) ou Reveal (sorteado, pagamentos abertos)
#[derive(AnchorSerialize, AnchorDeserialize, Clone, PartialEq, Eq)]
pub enum Phase {
    Commit,
    Reveal,
}

#[program]
pub mod bichocoin_game {
    use super::*;

    /// Inicializa o jogo. authority = operador (sua carteira).
    /// entry_fee = valor da aposta em lamports; prize_amount = prêmio em lamports.
    pub fn initialize(ctx: Context<Initialize>, entry_fee: u64, prize_amount: u64) -> Result<()> {
        require!(entry_fee > 0, GameError::InvalidAmount);
        require!(prize_amount > 0, GameError::InvalidAmount);

        let gs = &mut ctx.accounts.game_state;
        gs.authority = ctx.accounts.authority.key();
        gs.entry_fee = entry_fee;
        gs.prize_amount = prize_amount;
        gs.round = 0;
        gs.phase = Phase::Commit as u8;
        gs.committed_hash = [0u8; 32];
        gs.winning_animal = 0;
        gs.bets_in_round = 0;
        gs.bump = ctx.bumps.game_state;

        Ok(())
    }

    /// Operador publica o compromisso (hash) do resultado do round atual.
    /// O hash deve ser keccak/hash(round_bytes || secret).
    pub fn commit_round(ctx: Context<CommitRound>, round: u64, committed_hash: [u8; 32]) -> Result<()> {
        let gs = &mut ctx.accounts.game_state;
        require_keys_eq!(gs.authority, ctx.accounts.authority.key(), GameError::Unauthorized);
        require!(round == gs.round, GameError::RoundMismatch);
        require!(gs.phase == Phase::Commit as u8, GameError::InvalidPhase);

        gs.committed_hash = committed_hash;
        Ok(())
    }

    /// Jogador aposta em um bicho (1..=25) no round atual.
    pub fn place_bet(ctx: Context<PlaceBet>, round: u64, animal: u8) -> Result<()> {
        let gs = &mut ctx.accounts.game_state;
        require!(round == gs.round, GameError::RoundMismatch);
        require!(gs.phase == Phase::Commit as u8, GameError::InvalidPhase);
        require!(animal >= 1 && animal <= 25, GameError::InvalidAnimal);
        require!(gs.committed_hash != [0u8; 32], GameError::NoCommitYet);

        // transfere a aposta para o PDA do jogo (tesouro on-chain)
        let cpi = CpiContext::new(
            ctx.accounts.system_program.to_account_info(),
            Transfer {
                from: ctx.accounts.better.to_account_info(),
                to: gs.to_account_info(),
            },
        );
        transfer(cpi, gs.entry_fee)?;
        gs.bets_in_round = gs.bets_in_round.checked_add(1).unwrap();

        // registra a aposta (substitui se já existir para este round)
        let bet = &mut ctx.accounts.bet;
        bet.better = ctx.accounts.better.key();
        bet.round = round;
        bet.animal = animal;
        bet.claimed = false;

        Ok(())
    }

    /// Operador revela o segredo. O hash(round || secret) deve bater com o compromisso.
    /// O bicho vencedor = primeiro byte do secret % 25 + 1.
    pub fn reveal_round(ctx: Context<RevealRound>, round: u64, secret: Vec<u8>) -> Result<()> {
        let gs = &mut ctx.accounts.game_state;
        require_keys_eq!(gs.authority, ctx.accounts.authority.key(), GameError::Unauthorized);
        require!(round == gs.round, GameError::RoundMismatch);
        require!(gs.phase == Phase::Commit as u8, GameError::InvalidPhase);

        let mut data = Vec::with_capacity(8 + secret.len());
        data.extend_from_slice(&round.to_le_bytes());
        data.extend_from_slice(&secret);
        let computed: Hash = hash(&data);
        require!(computed.to_bytes() == gs.committed_hash, GameError::HashMismatch);

        let winning = (secret[0] % 25) + 1;
        gs.winning_animal = winning;
        gs.phase = Phase::Reveal as u8;

        Ok(())
    }

    /// Vencedor resgata o prêmio. Só durante a fase Reveal e se acertou o bicho.
    pub fn claim_prize(ctx: Context<ClaimPrize>, round: u64) -> Result<()> {
        let gs = &mut ctx.accounts.game_state;
        require!(round == gs.round, GameError::RoundMismatch);
        require!(gs.phase == Phase::Reveal as u8, GameError::InvalidPhase);

        let bet = &mut ctx.accounts.bet;
        require_keys_eq!(bet.better, ctx.accounts.better.key(), GameError::NotYourBet);
        require!(!bet.claimed, GameError::AlreadyClaimed);
        require!(bet.animal == gs.winning_animal, GameError::NotAWinner);

        bet.claimed = true;

        // paga do PDA do jogo para o vencedor
        let seeds: &[&[u8]] = &[b"game_state".as_ref(), &[gs.bump][..]];
        let signer_seeds = [seeds];
        let cpi = CpiContext::new_with_signer(
            ctx.accounts.system_program.to_account_info(),
            Transfer {
                from: gs.to_account_info(),
                to: ctx.accounts.better.to_account_info(),
            },
            &signer_seeds,
        );
        transfer(cpi, gs.prize_amount)?;

        Ok(())
    }

    /// Operador finaliza o round e abre o próximo (commit).
    pub fn next_round(ctx: Context<Mutate>, round: u64) -> Result<()> {
        let gs = &mut ctx.accounts.game_state;
        require_keys_eq!(gs.authority, ctx.accounts.authority.key(), GameError::Unauthorized);
        require!(round == gs.round, GameError::RoundMismatch);
        require!(gs.phase == Phase::Reveal as u8, GameError::InvalidPhase);

        gs.round = gs.round.checked_add(1).unwrap();
        gs.phase = Phase::Commit as u8;
        gs.committed_hash = [0u8; 32];
        gs.winning_animal = 0;
        gs.bets_in_round = 0;
        Ok(())
    }

    /// Operador saca lucro do tesouro do jogo.
    pub fn withdraw(ctx: Context<Mutate>, amount: u64) -> Result<()> {
        let gs = &mut ctx.accounts.game_state;
        require_keys_eq!(gs.authority, ctx.accounts.authority.key(), GameError::Unauthorized);

        let seeds: &[&[u8]] = &[b"game_state".as_ref(), &[gs.bump][..]];
        let signer_seeds = [seeds];
        let cpi = CpiContext::new_with_signer(
            ctx.accounts.system_program.to_account_info(),
            Transfer {
                from: gs.to_account_info(),
                to: ctx.accounts.authority.to_account_info(),
            },
            &signer_seeds,
        );
        transfer(cpi, amount)?;
        Ok(())
    }
}

#[derive(Accounts)]
pub struct Initialize<'info> {
    #[account(mut)]
    pub authority: Signer<'info>,
    #[account(
        init,
        payer = authority,
        space = 8 + GameState::INIT_SPACE,
        seeds = [b"game_state"],
        bump
    )]
    pub game_state: Account<'info, GameState>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct CommitRound<'info> {
    pub authority: Signer<'info>,
    #[account(mut, seeds = [b"game_state"], bump = game_state.bump)]
    pub game_state: Account<'info, GameState>,
}

#[derive(Accounts)]
#[instruction(round: u64)]
pub struct PlaceBet<'info> {
    #[account(mut)]
    pub better: Signer<'info>,
    #[account(mut, seeds = [b"game_state"], bump = game_state.bump)]
    pub game_state: Account<'info, GameState>,
    #[account(
        init_if_needed,
        payer = better,
        space = 8 + Bet::INIT_SPACE,
        seeds = [b"bet", round.to_le_bytes().as_ref(), better.key().as_ref()],
        bump
    )]
    pub bet: Account<'info, Bet>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct RevealRound<'info> {
    pub authority: Signer<'info>,
    #[account(mut, seeds = [b"game_state"], bump = game_state.bump)]
    pub game_state: Account<'info, GameState>,
}

#[derive(Accounts)]
pub struct ClaimPrize<'info> {
    #[account(mut)]
    pub better: Signer<'info>,
    #[account(mut, seeds = [b"game_state"], bump = game_state.bump)]
    pub game_state: Account<'info, GameState>,
    #[account(mut, seeds = [b"bet", game_state.round.to_le_bytes().as_ref(), better.key().as_ref()], bump = bet.bump)]
    pub bet: Account<'info, Bet>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct Mutate<'info> {
    pub authority: Signer<'info>,
    #[account(mut, seeds = [b"game_state"], bump = game_state.bump)]
    pub game_state: Account<'info, GameState>,
    pub system_program: Program<'info, System>,
}

#[account]
#[derive(InitSpace)]
pub struct GameState {
    pub authority: Pubkey,
    pub entry_fee: u64,
    pub prize_amount: u64,
    pub round: u64,
    pub phase: u8, // 0 = Commit, 1 = Reveal
    pub committed_hash: [u8; 32],
    pub winning_animal: u8,
    pub bets_in_round: u64,
    pub bump: u8,
}

#[account]
#[derive(InitSpace)]
pub struct Bet {
    pub better: Pubkey,
    pub round: u64,
    pub animal: u8,
    pub claimed: bool,
    pub bump: u8,
}

#[error_code]
pub enum GameError {
    Unauthorized,
    InvalidPhase,
    InvalidAnimal,
    RoundMismatch,
    HashMismatch,
    NoCommitYet,
    NotAWinner,
    AlreadyClaimed,
    NotYourBet,
    InvalidAmount,
}
