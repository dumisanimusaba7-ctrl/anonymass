interface ImportMetaEnv {
  /** Google Search Console HTML-tag verification token (content value only). */
  readonly PUBLIC_GOOGLE_SITE_VERIFICATION?: string
  /** Bing Webmaster Tools verification token (content value only). */
  readonly PUBLIC_BING_SITE_VERIFICATION?: string
  /** Overrides the canonical site address (default www.optima-industrial-solutions.com). */
  readonly PUBLIC_SITE_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
