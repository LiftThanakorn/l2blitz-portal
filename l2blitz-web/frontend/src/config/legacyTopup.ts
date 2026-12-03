// Same-origin legacy payment entry on Pages; local Vite uses the live payment page.
export const LEGACY_TOPUP_URL = import.meta.env.DEV ? 'https://l2blitz.pages.dev/topup' : '/topup';
