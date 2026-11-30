import { useEffect } from "react";
import { siteConfig } from "../../data/portfolio";

/**
 * Updates per-route document title, meta description, canonical URL, and Open Graph tags.
 * Static HTML for crawlers is also injected at build time by scripts/prerender.mjs.
 */
export default function SeoHead({ title, description, path = "/" }) {
  useEffect(() => {
    const baseUrl = siteConfig.siteUrl.replace(/\/+$/, "");
    const cleanPath = path.startsWith("/") ? path : `/${path}`;
    const canonicalUrl = `${baseUrl}${cleanPath === "/" ? "" : cleanPath}`;

    if (title) {
      document.title = title;
      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute("content", title);
      const twTitle = document.querySelector('meta[name="twitter:title"]');
      if (twTitle) twTitle.setAttribute("content", title);
    }

    if (description) {
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute("content", description);
      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute("content", description);
      const twDesc = document.querySelector('meta[name="twitter:description"]');
      if (twDesc) twDesc.setAttribute("content", description);
    }

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute("href", canonicalUrl);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute("content", canonicalUrl);
  }, [title, description, path]);

  return null;
}
