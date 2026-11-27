/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Üretimde göreli yol (/api/v1); yerelde Vite vekili aynı yolu kullanır. */
  readonly VITE_API_BASE_URL?: string
  readonly VITE_APP_VERSION?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
