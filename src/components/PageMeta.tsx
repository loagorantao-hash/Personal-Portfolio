import { useEffect } from "react";

interface Props { title: string; description: string; path: string; }

const PageMeta = ({ title, description, path }: Props) => {
  useEffect(() => {
    document.title = `${title} | Loago Junior Rantao`;
    const setMeta = (selector: string, attribute: string, value: string, create: () => HTMLElement) => {
      let element = document.head.querySelector<HTMLElement>(selector);
      if (!element) { element = create(); document.head.appendChild(element); }
      element.setAttribute(attribute, value);
    };
    setMeta('meta[name="description"]', "content", description, () => Object.assign(document.createElement("meta"), { name: "description" }));
    setMeta('meta[property="og:title"]', "content", `${title} | Loago Junior Rantao`, () => Object.assign(document.createElement("meta"), { property: "og:title" }));
    setMeta('meta[property="og:description"]', "content", description, () => Object.assign(document.createElement("meta"), { property: "og:description" }));
    setMeta('meta[property="og:url"]', "content", `https://loagoportfolio.vercel.app${path}`, () => Object.assign(document.createElement("meta"), { property: "og:url" }));
    setMeta('meta[name="twitter:title"]', "content", `${title} | Loago Junior Rantao`, () => Object.assign(document.createElement("meta"), { name: "twitter:title" }));
    setMeta('meta[name="twitter:description"]', "content", description, () => Object.assign(document.createElement("meta"), { name: "twitter:description" }));
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement("link"); canonical.rel = "canonical"; document.head.appendChild(canonical); }
    canonical.href = `https://loagoportfolio.vercel.app${path}`;
  }, [title, description, path]);
  return null;
};

export default PageMeta;
