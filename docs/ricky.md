# Ricky

Ricky is a private macOS-focused build of Zephium. It keeps Zephium's WebKit
engine, browser data model, security boundaries, blocker, developer features,
and original visual assets while using a separate application identity and
focused default product graph.

## Development and release

Use the versions pinned by `rust-toolchain.toml`, `.node-version`, and
`package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev       # development identity; not the release app
pnpm build     # production bundle
```

The macOS production bundle is `target/release/bundle/macos/Ricky.app`. It can
be copied to `/Applications/Ricky.app` and launched independently of the
checkout. The release identifier is `app.ricky.browser`; the original Zephium
identifier and updater channel are not used by Ricky.

Ricky currently has no configured binary update endpoint or signing key. This
prevents an upstream Zephium update from replacing the Ricky bundle. Security
maintenance is source-based: review upstream Zephium changes, retain the
reviewed fork files and lockfiles, then rebuild and qualify Ricky. A future
Ricky updater must use a Ricky-owned signed endpoint and key.

## Local data

On macOS, Ricky's application data is kept under:

`~/Library/Application Support/app.ricky.browser/`

This contains the metadata database, profile databases, WebKit content data,
blocker data, notes, and startup-recovery state. Logs are under
`~/Library/Logs/app.ricky.browser/`. Credentials remain in the platform secure
credential store. Installing or rebuilding Ricky does not migrate, delete, or
reset the existing data automatically.

## Scope and limitations

Work, AI agents, voice, MCP, and productivity integrations are excluded from
the default Ricky production graph; ordinary browsing and external AI websites
remain available. Native ad/tracker blocking, WebKit hardware acceleration,
media playback, manual Picture-in-Picture, developer tools, authentication,
and profile isolation remain part of the browser.

The lifecycle policy protects tabs with native audio, active media playback,
capture, or Picture-in-Picture from suspension/discard. It does not claim to
detect every form of unsaved website state; uncertain discard probes fail
closed. Native macOS audio, GPU, signing/notarization, and long-running
real-world browsing qualification still require testing on the target Mac.

The project preserves Zephium's source attribution, documentation, status-page
name, license notices, and original icon/wallpaper assets. Ricky branding is
limited to the user-facing application identity and homepage wordmark.
