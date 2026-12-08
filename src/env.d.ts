/// <reference types="astro/client" />

interface ImportMetaEnv {
  /** Bing Webmaster Tools 的 msvalidate.01 验证码（可选） */
  readonly PUBLIC_BING_VERIFICATION?: string;
  /** Google Search Console 的 HTML 标记验证码（可选） */
  readonly PUBLIC_GOOGLE_VERIFICATION?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
