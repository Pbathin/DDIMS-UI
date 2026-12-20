// The UI stores only synthetic demo session records. This is not a real
// authentication or authorization boundary; a production backend must enforce both.
type SessionStorage = Pick<Storage, "getItem" | "setItem" | "removeItem">;
type StorageAccessor = () => SessionStorage;

export function isRecord(input: unknown): input is Record<string, unknown> {
  return typeof input === "object" && input !== null && !Array.isArray(input);
}

export function hasStrings(input: Record<string, unknown>, keys: readonly string[]): boolean {
  return keys.every((key) => typeof input[key] === "string" && input[key].trim().length > 0);
}

export function readDemoSession<T>(
  storage: StorageAccessor,
  key: string,
  validate: (value: unknown) => value is T,
): T | null {
  try {
    const raw = storage().getItem(key);
    if (raw === null) return null;
    const parsed: unknown = JSON.parse(raw);
    return validate(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function persistDemoSession<T>(storage: StorageAccessor, key: string, value: T | null) {
  try {
    if (value === null) storage().removeItem(key);
    else storage().setItem(key, JSON.stringify(value));
  } catch {
    // Storage may be unavailable in private browsing. The in-memory demo
    // session can still be used until a reload.
  }
}
