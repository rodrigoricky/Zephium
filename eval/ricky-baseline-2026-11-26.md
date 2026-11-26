# Ricky baseline: unmodified Zephium release

Date: 2026-11-26
Host: Apple Silicon MacBook Air, macOS 26.7.1, arm64
Rust: 1.95.0
Node: 24.18.0
pnpm: 11.17.0

This is an unmodified source baseline. The bundle was built from the approved
checkout before Ricky changes, with a temporary isolated Tauri identity
`app.zephium.baseline`. The normal `app.zephium` data directory and installed
applications were not used.

Build command:

```sh
pnpm install --frozen-lockfile
pnpm build
```

The release bundle completed successfully:

- `Zephium.app`: 49.32 MiB
- `Zephium_1.0.5_aarch64.dmg`: 25.31 MiB

The build emitted an existing Svelte `state_referenced_locally` warning and
warnings from the vendored `tao` crate. No build error occurred.

## Measurement

The isolated application was launched from:

```text
target/release/bundle/macos/Zephium Baseline.app
```

Process-family measurement included the Tauri process, WebKit WebContent,
WebKit Networking, WebKit GPU, and auxiliary coalition members using:

```sh
cargo xtask measure-macos-process-family \
  --bundle-id app.zephium.baseline \
  --duration-seconds 60 \
  --interval-millis 1000 \
  --label zephium-baseline-settled-60s
```

After a fresh-profile startup period and a 60-second settling delay:

| Metric | Result |
| --- | ---: |
| Observed processes | 5 |
| Peak processes | 5 |
| Peak physical footprint | 396.58 MiB |
| Terminal physical footprint | 338.12 MiB |
| Peak resident memory | 100.07 MiB |
| Terminal resident memory | 96.12 MiB |
| Aggregate user CPU | 32 ms |
| Aggregate system CPU | 149 ms |
| Package idle wakeups | 0 |
| Interrupt wakeups | 170 |
| Page-ins | 528 |
| Disk reads | 18.68 MiB |

A separate 30-second post-startup sample included initialization and filter
activity and reached 847.24 MiB peak physical footprint, 375.48 MiB terminal
footprint, and 3.02 seconds aggregate CPU. It is retained as startup activity,
not steady idle performance.

## Limitations

This first P0 evidence does not yet establish startup latency, active browsing
cost, multi-tab memory, energy use, swap behavior, or Chrome-relative savings.
Those require the controlled P10 matrix with equivalent workloads and repeated
alternating runs.
