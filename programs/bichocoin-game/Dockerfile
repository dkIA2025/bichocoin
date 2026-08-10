# Rust 1.85 base (cargo 1.85) + platform-tools v1.54 (rustc >=1.85 + target sbpf-solana-solana)
FROM rust:1.85-bookworm

RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential pkg-config libssl-dev protobuf-compiler ca-certificates curl git \
    && rm -rf /var/lib/apt/lists/*

# Baixa a platform-tools v1.54 (rustc >=1.85 + target sbpf) direto do GitHub
ENV PLATFORM_TOOLS_VERSION=v1.54
RUN cd /opt && \
    curl -sSfL "https://github.com/anza-xyz/platform-tools/releases/download/${PLATFORM_TOOLS_VERSION}/platform-tools-linux-aarch64.tar.bz2" -o pt.tar.bz2 && \
    mkdir -p platform-tools && \
    tar -xjf pt.tar.bz2 -C platform-tools --strip-components=1 && \
    rm pt.tar.bz2

# Usa o cargo+rustc da platform-tools (que tem o target sbpf e cargo >=1.85)
ENV PATH="/opt/platform-tools/rust/bin:$PATH"

WORKDIR /build
COPY . /build

# Compila o programa para SBF (Solana BPF)
RUN cargo build --target sbpf-solana-solana --release

CMD ["sh"]
