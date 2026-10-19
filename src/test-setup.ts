/**
 * Test setup: a working localStorage on every Node version.
 *
 * Node 25+ defines its own `localStorage` global, which is `undefined` unless
 * Node is started with --localstorage-file. Vitest copies jsdom's window onto
 * the global only for keys Node doesn't already have, so on Node 26 jsdom's
 * Storage never arrives: every profile save silently failed, and the two
 * "saved profile" tests went red while the app itself was fine (CI on Node 22
 * passed). Where jsdom's Storage did arrive, this does nothing.
 */
if (typeof globalThis.localStorage === 'undefined') {
  const store = new Map<string, string>()
  const storage: Storage = {
    getItem: (key) => store.get(key) ?? null,
    setItem: (key, value) => void store.set(key, String(value)),
    removeItem: (key) => void store.delete(key),
    clear: () => store.clear(),
    key: (index) => [...store.keys()][index] ?? null,
    get length() {
      return store.size
    },
  }
  Object.defineProperty(globalThis, 'localStorage', { value: storage, configurable: true })
}
