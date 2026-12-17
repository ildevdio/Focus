import { useEffect } from "react";

interface PageMetaProps {
  title: string;
  description: string;
  canonicalPath?: string;
}

/**
 * Atualiza dinamicamente metadados de SEO (title, meta description, Open Graph e canonical)
 * em cada rota da aplicação SPA para melhor indexação e compartilhamento.
 */
const PageMeta = ({ title, description, canonicalPath }: PageMetaProps) => {
  useEffect(() => {
    document.title = title;

    const setMeta = (selector: string, attr: "name" | "property", key: string, content: string) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[property="og:title"]', "property", "og:title", title);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", title);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", description);

    if (canonicalPath) {
      const canonicalHref = `https://focus-solutions.tech${canonicalPath}`;
      setMeta('meta[property="og:url"]', "property", "og:url", canonicalHref);

      let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!link) {
        link = document.createElement("link");
        link.setAttribute("rel", "canonical");
        document.head.appendChild(link);
      }
      link.setAttribute("href", canonicalHref);
    }
  }, [title, description, canonicalPath]);

  return null;
};

export default PageMeta;
