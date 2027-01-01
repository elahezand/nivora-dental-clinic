import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import http from "../services/http";
import { ApiError } from "../utils/apiError";
let client: QueryClient;
let saved: unknown;
let fail: boolean;
import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import { JSDOM } from "jsdom";
import { act, type ReactNode } from "react";
import type { Root } from "react-dom/client";
import { PatientPortal, VisitPlanner, VisitPreview } from "../components/clinic/visit-planner";

let dom: JSDOM;
let root: Root;
const planner = <VisitPlanner initialDoctor="Dr. Sara Ellis" initialService="general"
  options={[{ id: "general", name: "General dentistry" }, { id: "implants", name: "Dental implants" }]} />;

beforeEach(async () => {
  client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  saved = null;
  fail = false;
  http.defaults.adapter = async config => {
    if (config.method === "put") {
      if (fail) throw new ApiError("Changes could not be saved.");
      saved = JSON.parse(config.data);
    }
    if (config.method === "delete") saved = null;
    return { data: { success: true, data: saved }, status: 200, statusText: "OK", headers: {}, config };
  };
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
  client.clear();
  dom.window.close();
});

async function show(component: ReactNode) {
  await act(async () => root.render(<QueryClientProvider client={client}>{component}</QueryClientProvider>));
  await act(async () => { await new Promise(resolve => setTimeout(resolve, 20)); });
}

async function click(label: string) {
  const button = [...document.querySelectorAll("button")].find(item => item.textContent?.trim() === label);
  assert.ok(button, label);
  await act(async () => { button.click(); await new Promise(resolve => setTimeout(resolve, 20)); });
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
  await click("Request a visit");
  assert.equal(sessionStorage.length, 0);
  const day = await chooseDateAndTime();
  assert.match(document.body.textContent!, /Ready to review/);
  await click("Request a visit");
  assert.equal(document.activeElement?.textContent, "Visit request saved");
  assert.match(document.body.textContent!, /not confirmed yet/);
  assert.match(document.body.textContent!, /Request received/);
  assert.match(document.body.textContent!, /Dr. Sara Ellis/);
  assert.ok(document.querySelector('a[href="/portal"]'));
  await show(<PatientPortal />);
  assert.match(document.body.textContent!, /Your visit request/);
  assert.match(document.body.textContent!, /awaiting confirmation/);
  assert.match(document.body.textContent!, /General dentistry/);
  assert.match(document.body.textContent!, /Dr. Sara Ellis/);
  const [, month, , year] = day.split(" ");
  assert.ok(document.body.textContent!.includes(month + " " + year));
  assert.match(document.body.textContent!, /9:00 am/);
  assert.doesNotMatch(document.body.textContent!, /Clinic time/);
  assert.doesNotMatch(document.body.textContent!, /Emma/);
  assert.ok(document.querySelector('a[href="/book"]'));
  assert.ok(day);
});

test("replaces a visit, keeps it after declining cancellation, then removes it on confirmation", async () => {
  await show(planner);
  await chooseDateAndTime();
  await click("Request a visit");
  await show(<PatientPortal />);
  await show(planner);
  await act(async () => document.querySelectorAll<HTMLInputElement>("input[type=radio]")[1].click());
  await click("Update request");
  await show(<PatientPortal />);
  await click("Cancel request");
  await click("Keep visit");
  assert.match(document.body.textContent!, /10:30 am/);
  await click("Cancel request");
  await click("Confirm cancellation");
  assert.equal(sessionStorage.length, 0);
  await show(null);
  await show(<PatientPortal />);
  assert.match(document.body.textContent!, /No visit requested/);
});

test("shows a save failure without reporting success and allows a retry", async () => {
  await show(planner);
  await chooseDateAndTime();
  fail = true;
  await click("Request a visit");
  assert.match(document.querySelector('[role="alert"]')!.textContent!, /could not be saved/);
  assert.equal(sessionStorage.length, 0);
  fail = false;
  await click("Request a visit");
  assert.ok(saved);
});

test("the portal preview keeps patient interactions local", async () => {
  await show(<VisitPreview />);
  const calendar = document.querySelector('[aria-label="Visit calendar"]')!;
  assert.match(calendar.textContent!, /requested visit/);
  await act(async () => calendar.querySelector<HTMLButtonElement>('[aria-label="Next month"]')!.click());
  assert.doesNotMatch(calendar.textContent!, /requested visit/);
  await click("Back to visit date");
  assert.match(calendar.textContent!, /requested visit/);
  await act(async () => document.querySelector<HTMLButtonElement>('[aria-label="Open notifications, 1 unread"]')!.click());
  await click("Mark as read");
  assert.ok(document.querySelector('[aria-label="Open notifications"]'));
  await click("View request");
  assert.match(document.body.textContent!, /Past appointments/);
  assert.equal(document.querySelector('[aria-label="Visit calendar"]'), null);
  const row = document.querySelector("details summary")!;
  assert.match(row.textContent!, /Dental implants/);
  await act(async () => (row as HTMLElement).click());
  assert.ok(document.querySelector("details[open]"));
  await click("Cancel request");
  await click("Keep visit");
  await click("My profile");
  await click("Edit profile");
  await click("Cancel");
  await click("Notifications");
  assert.ok(document.querySelector('[role="status"]')?.textContent?.includes("Read"));
  assert.equal(saved, null);
});

test("development portal shows a dismissible sample only when the account is empty", async t => {
  const previous = process.env.NODE_ENV;
  Reflect.set(process.env, "NODE_ENV", "development");
  t.after(() => {
    if (previous === undefined) Reflect.deleteProperty(process.env, "NODE_ENV");
    else Reflect.set(process.env, "NODE_ENV", previous);
  });
  await show(<PatientPortal />);
  assert.match(document.body.textContent!, /Sample visit/);
  assert.match(document.body.textContent!, /Dental implants/);
  await click("Reschedule");
  assert.match(document.body.textContent!, /2:00 pm/);
  assert.equal(saved, null);
  await click("Hide sample");
  assert.match(document.body.textContent!, /No visit requested/);
  assert.doesNotMatch(document.body.textContent!, /Sample visit/);
});
