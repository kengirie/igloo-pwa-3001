import { configureWasmBridgeLoader, configureWasmProfileLoader } from 'igloo-shared';

let configured = false;

export function ensureIglooSharedConfigured() {
  if (configured) {
    return;
  }

  if (typeof window === 'undefined' || !window.location?.origin) {
    return;
  }

  // PR20: import the self-verifying `_loader.mjs` wrapper (not the raw glue
  // `.js`) so the embedded SHA-384 integrity check runs before the wasm is
  // instantiated. The wrapper fetches `_bg.wasm` via `wasmBinaryUrl` itself.
  // Base-relative (not origin-absolute) so the site works under a
  // GitHub Pages project subpath.
  const baseUrl = new URL(import.meta.env.BASE_URL || './', window.location.href);
  configureWasmBridgeLoader({
    loaderImportUrl: new URL('wasm/bifrost_bridge_wasm_loader.mjs', baseUrl).toString(),
    wasmBinaryUrl: new URL('wasm/bifrost_bridge_wasm_bg.wasm', baseUrl).toString(),
  });
  configureWasmProfileLoader({
    loaderImportUrl: new URL('wasm/bifrost_profile_wasm_loader.mjs', baseUrl).toString(),
    wasmBinaryUrl: new URL('wasm/bifrost_profile_wasm_bg.wasm', baseUrl).toString(),
  });
  configured = true;
}
