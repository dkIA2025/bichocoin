import { useWallet } from "@solana/wallet-adapter-react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";

export function WalletButton() {
  const { connected, publicKey } = useWallet();

  if (connected && publicKey) {
    const addr = publicKey.toBase58();
    const short = `${addr.slice(0, 4)}...${addr.slice(-4)}`;
    return (
      <div className="wallet-connected">
        <span className="wallet-address">{short}</span>
        <WalletMultiButton />
      </div>
    );
  }

  return <WalletMultiButton />;
}
