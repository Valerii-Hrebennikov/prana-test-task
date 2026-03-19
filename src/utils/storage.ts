export type StorageMetaIndex = Record<string, number>;

const META_KEY = "__cache_meta_v1__";

function nowMs() {
  return Date.now();
}

export function readMetaIndex(storage: Storage = window.localStorage): StorageMetaIndex {
  const raw = storage.getItem(META_KEY);
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object") return {};
    const idx: StorageMetaIndex = {};
    for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof v === "number" && Number.isFinite(v)) idx[k] = v;
    }
    return idx;
  } catch {
    return {};
  }
}

export function writeMetaIndex(
  index: StorageMetaIndex,
  storage: Storage = window.localStorage
) {
  storage.setItem(META_KEY, JSON.stringify(index));
}

export function getWrittenAtMs(
  key: string,
  storage: Storage = window.localStorage
): number | null {
  const idx = readMetaIndex(storage);
  return typeof idx[key] === "number" ? idx[key] : null;
}

export function setItemWithMeta(
  key: string,
  value: string,
  storage: Storage = window.localStorage,
  writtenAtMs: number = nowMs()
) {
  storage.setItem(key, value);
  const idx = readMetaIndex(storage);
  idx[key] = writtenAtMs;
  writeMetaIndex(idx, storage);
}

export function removeItemWithMeta(key: string, storage: Storage = window.localStorage) {
  storage.removeItem(key);
  const idx = readMetaIndex(storage);
  if (key in idx) {
    delete idx[key];
    writeMetaIndex(idx, storage);
  }
}

export function clearStorageWithMeta(storage: Storage = window.localStorage) {
  storage.clear();
  // storage.clear() deletes META_KEY too, so nothing else to do.
}

export type StorageEntry = {
  key: string;
  value: string | null;
  writtenAtMs: number | null;
  isMetaIndex: boolean;
};

export function listStorageEntries(storage: Storage = window.localStorage): StorageEntry[] {
  const idx = readMetaIndex(storage);
  const keys = Array.from({ length: storage.length }, (_, i) => storage.key(i)).filter(
    (k): k is string => typeof k === "string"
  );
  keys.sort((a, b) => a.localeCompare(b));
  return keys.map((key) => ({
    key,
    value: storage.getItem(key),
    writtenAtMs: typeof idx[key] === "number" ? idx[key] : null,
    isMetaIndex: key === META_KEY,
  }));
}

