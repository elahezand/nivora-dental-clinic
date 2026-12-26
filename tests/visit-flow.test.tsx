import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import { JSDOM } from "jsdom";
import { act, type ReactNode } from "react";
import type { Root } from "react-dom/client";
import { DemoPortal, VisitPlanner } from "../components/clinic/visit-planner";

let dom: JSDOM;
let root: Root;
const planner = <VisitPlanner initialDoctor="Dr. Sara Ellis" initialService="general"
  options={[{ id: "general", name: "General dentistry" }, { id: "implants", name: "Dental implants" }]} />;

beforeEach(async () => {
  dom = new JSDOM('<main></main>', { url: "https://nivora.example/book" });
  Object.assign(globalThis, {
    IS_REACT_ACT_ENVIRONMENT: true, window: dom.window, document: dom.window.document,
    self: dom.window, sessionStorage: dom.window.sessionStorage, HTMLElement: dom.window.HTMLElement,
  });
  const { createRoot } = await import("react-dom/client");
  root = createRoot(document.querySelector("main")!);
});

afterEach(async () => {
  await act(async () => root.unmount());
  dom.window.close();
});

async function show(component: ReactNode) {
  await act(async () => root.render(component));
}

async function click(label: string) {
  const button = [...document.querySelectorAll("button")].find(item => item.textContent === label);
  assert.ok(button, label);
  await act(async () => button.click());
}

async function chooseDateAndTime() {
  const day = document.querySelector<HTMLSelectElement>("select[name=day]")!;
  await act(async () => {
    day.selectedIndex = 1;
    day.dispatchEvent(new window.Event("change", { bubbles: true }));
  });
  await act(async () => document.querySelector<HTMLInputElement>("input[type=radio]")!.click());
  return day.value;
}

test("requires a complete visit and carries the selections into the portal", async () => {
  await show(planner);
  await click("Book demo visit");
  assert.equal(sessionStorage.length, 0);
  const day = await chooseDateAndTime();
  assert.match(document.body.textContent!, /Ready to review/);
  await click("Book demo visit");
  assert.equal(document.activeElement?.textContent, "Demo visit saved");
  assert.match(document.body.textContent!, /Sample visit saved/);
  assert.match(document.body.textContent!, /Manage it in the portal/);
  assert.ok(document.querySelector('a[href="/portal"]'));
  await show(<DemoPortal />);
  const summary = [...document.querySelectorAll("dd")].map(item => item.textContent);
  assert.deepEqual(summary, ["General dentistry", "Dr. Sara Ellis", day, "9:00 am"]);
  assert.ok(document.querySelector('a[href="/book"]'));
});

test("replaces a visit, keeps it after declining cancellation, then removes it on confirmation", async () => {
  await show(planner);
  await chooseDateAndTime();
  await click("Book demo visit");
  await show(<DemoPortal />);
  await show(planner);
  await act(async () => document.querySelectorAll<HTMLInputElement>("input[type=radio]")[1].click());
  await click("Replace demo visit");
  await show(<DemoPortal />);
  await click("Cancel demo visit");
  await click("Keep visit");
  assert.match(document.body.textContent!, /10:30 am/);
  await click("Cancel demo visit");
  await click("Confirm cancellation");
  assert.equal(sessionStorage.length, 0);
  await show(null);
  await show(<DemoPortal />);
  assert.match(document.body.textContent!, /No demo visit booked/);
});

test("shows a storage failure without reporting success and allows a retry", async () => {
  await show(planner);
  await chooseDateAndTime();
  const storage = dom.window.Storage.prototype;
  const save = storage.setItem;
  storage.setItem = () => { throw new Error("Storage blocked"); };
  await click("Book demo visit");
  assert.match(document.querySelector('[role="alert"]')!.textContent!, /could not be saved/);
  assert.equal(sessionStorage.length, 0);
  storage.setItem = save;
  await click("Book demo visit");
  assert.equal(sessionStorage.length, 1);
});
