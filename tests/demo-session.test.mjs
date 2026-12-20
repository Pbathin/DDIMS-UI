import { test } from "node:test";
import assert from "node:assert/strict";
import {
  hasStrings,
  isRecord,
  persistDemoSession,
  readDemoSession,
} from "../src/lib/demo-session.ts";

const key = "synthetic-session";
function validate(value) {
  return isRecord(value) && hasStrings(value, ["id", "name"]);
}
function storage(initial = {}) {
  const data = new Map(Object.entries(initial));
  return () => ({
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value),
    removeItem: (key) => data.delete(key),
  });
}

test("missing, malformed and wrong-shape sessions return null", () => {
  for (const value of [undefined, "{broken", "null", "[]", "{}", '{"id":4,"name":"Demo"}']) {
    assert.equal(
      readDemoSession(storage(value === undefined ? {} : { [key]: value }), key, validate),
      null,
    );
  }
});
test("valid synthetic sessions round-trip and logout clears them", () => {
  const mem = storage();
  const user = { id: "demo", name: "Test user" };
  persistDemoSession(mem, key, user);
  assert.deepEqual(readDemoSession(mem, key, validate), user);
  persistDemoSession(mem, key, null);
  assert.equal(readDemoSession(mem, key, validate), null);
});
test("unavailable storage does not crash session hydration or persistence", () => {
  const blocked = () => {
    throw new Error("Unavailable storage");
  };
  assert.equal(readDemoSession(blocked, key, validate), null);
  assert.doesNotThrow(() => persistDemoSession(blocked, key, { id: "demo", name: "Test" }));
  assert.doesNotThrow(() => persistDemoSession(blocked, key, null));
});
test("session validation rejects blank and non-string fields", () => {
  assert.equal(validate({ id: " ", name: "Demo" }), false);
  assert.equal(validate({ id: "demo", name: null }), false);
  assert.equal(validate({ id: "demo", name: "Demo" }), true);
});
