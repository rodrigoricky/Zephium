import type { SpaceThemeView } from "$shared/ipc/bindings";

/** The `ui.theme` and `ui.theme-custom` values a space's own theme stands in for. */
export function spaceThemeValues(
  own: SpaceThemeView | null,
  app: { theme: string; custom: string },
) {
  if (own === null) return app;
  return own.kind === "preset"
    ? { theme: own.id, custom: app.custom }
    : { theme: "custom", custom: own.seeds };
}

let shownSpace: string | null = null;
let shownKey = "";

/**
 * Applies the window's customization. Moving to a space that wears another
 * theme applies immediately; a full-document View Transition would capture
 * and repaint the whole browser window during a switch. Moving between spaces
 * that dress the window the same way applies nothing, so a switch repaints no
 * chrome.
 */
export function applySpaceTheme(space: string | null, key: string, apply: () => void) {
  const moved = space !== shownSpace;
  const changed = key !== shownKey;
  const first = shownSpace === null;
  shownSpace = space;
  shownKey = key;
  if (!first && moved && !changed) return;
  apply();
}
