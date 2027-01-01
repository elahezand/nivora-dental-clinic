import assert from "node:assert/strict";
import test from "node:test";
import { readVisit, upcomingDays } from "../components/clinic/visit.ts";

const visit = {
  service: "General dentistry",
  doctor: "Dr. Sara Ellis",
  day: "Mon, Jan 4, 2027",
  time: "9:00 am",
};

test("offers the next ten weekdays across a year boundary", () => {
  const start = new Date("2026-12-31T15:00:00Z");
  const days = upcomingDays(start);
  assert.equal(new Set(days).size, 10);
  assert.equal(days[0], "Fri, Jan 1, 2027");
  assert.equal(days[1], visit.day);
  assert.ok(days.every(day => !/^(Sat|Sun)/.test(day)));
  assert.equal(start.getUTCDate(), 31);
});

test("restores only the fields used by the visit form", () => {
  assert.deepEqual(readVisit(JSON.stringify({ ...visit, extra: true })), visit);
  assert.deepEqual(readVisit(JSON.stringify({ ...visit, status: "confirmed" })), { ...visit, status: "confirmed" });
});

test("ignores missing, damaged and invalid session data", () => {
  for (const raw of [null, "{", "null", "[]", "{}", JSON.stringify({ ...visit, doctor: " " }),
    JSON.stringify({ ...visit, time: "11:00 pm" })]) {
    assert.equal(readVisit(raw), null);
  }
});
