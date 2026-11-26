import { afterEach, expect, test, vi } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-svelte";
import { flushSync } from "svelte";
import "$styles/global.css";
import type { SidebarNodeView } from "$shared/ipc/bindings";
import { emitNativeEvent } from "$shared/testing/native-events";
import { revision, tabFixture } from "$shared/testing/fixtures";
import { surface } from "$domain/surface";
import { tabs } from "$domain/tabs";
import Shell from "../Shell.svelte";

vi.mock("$shared/ipc/bindings", async () => {
  const { mockBindings } = await import("$shared/testing/bindings");
  return mockBindings({
    pagePermissionCardHost: async () => {},
    tabsBootstrap: async () => {},
    sidebarSetHidden: async () => {},
    sidebarPeek: async () => {},
    sidebarSetWidth: async () => {},
  });
});

afterEach(() => {
  surface.dispose();
  tabs.dispose();
});

let projection = 1_000;
const open = ["a", "b", "c", "d"].map((id) => tabFixture({ id, title: `Tab ${id}` }));
const node = (id: string): SidebarNodeView => ({
  id,
  parent_id: null,
  section: "today",
  kind: { type: "tab", tab_id: id },
});
const select = (active: string, space: string | null = null, only = open) => {
  emitNativeEvent("itemsChanged", {
    projection_revision: revision((projection += 1)),
    profile: null,
    spaces: [],
    active_space_id: space,
    nodes: only.map((tab) => node(tab.id)),
    tabs: only,
    active,
    split_group: null,
  });
  flushSync();
};
const row = (id: string) =>
  document.querySelector<HTMLElement>(`.browse-tab[data-zephium-tab-id="${id}"]`)!;

test("the current tab changes without creating a selection animation", async () => {
  await page.viewport(900, 700);
  await surface.init();
  await tabs.init();
  select("a");
  await render(Shell);

  select("d");
  expect(document.querySelector(".selection-glide")).toBeNull();
  expect(row("d").hasAttribute("data-gliding")).toBe(false);
  expect(getComputedStyle(row("d")).backgroundColor).not.toBe("rgba(0, 0, 0, 0)");
});

test("a second tab change also remains animation-free", async () => {
  await page.viewport(900, 700);
  await surface.init();
  await tabs.init();
  select("a");
  await render(Shell);

  select("d");
  select("b");
  expect(document.querySelectorAll(".selection-glide")).toHaveLength(0);
  expect(row("d").hasAttribute("data-gliding")).toBe(false);
  expect(row("b").hasAttribute("data-gliding")).toBe(false);
});

test("the current tab's plate never crosses from one space's list to another's", async () => {
  await page.viewport(900, 700);
  await surface.init();
  await tabs.init();
  select("a", "home", open.slice(0, 2));
  await render(Shell);

  // Another space is another sheet: its current tab is simply lit there.
  select("d", "studio", open.slice(2));
  expect(document.querySelector(".selection-glide")).toBeNull();
  expect(row("d").hasAttribute("data-gliding")).toBe(false);
  expect(row("d").dataset.selected).toBe("true");

  // Within a space the active row also changes immediately.
  select("c", "studio", open.slice(2));
  expect(document.querySelector(".selection-glide")).toBeNull();
});
