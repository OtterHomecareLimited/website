// Markdown (blog post) pictures: serve the AVIF/WebP versions made by
// scripts/optimise-images.mjs and load them only as the reader scrolls.
//
// Markdown turns ![alt](/img/blog/x.jpg) into a plain <img> with the original
// JPEG, and every one loaded at once: the newsletter posts were 1.0–1.2 MB on a
// phone (Dec 2026 review). This wraps each one in the same <picture> that
// <Photo> uses, so a phone gets a small AVIF, and marks it lazy. A post's main
// photo comes from the page template, not the markdown, so it still loads first.

import { readFileSync, existsSync } from "node:fs";
import path from "node:path";

const SIZES = "(max-width: 900px) 100vw, 760px";

function loadManifest() {
  const file = path.resolve("public/opt/manifest.json");
  return existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : {};
}

export default function rehypeBlogImages() {
  return (tree) => {
    const manifest = loadManifest();
    const visit = (node) => {
      if (!node.children) return;
      node.children = node.children.map((child) => {
        if (child.type === "element" && child.tagName === "img") {
          const props = child.properties || {};
          props.loading = "lazy";
          props.decoding = "async";
          child.properties = props;
          const src = typeof props.src === "string" ? props.src : "";
          const entry = manifest[src.replace(/^\//, "")];
          if (!entry) return child;
          const set = (fmt) => entry.widths.map((w) => `/opt/${entry.base}-${w}.${fmt} ${w}w`).join(", ");
          return {
            type: "element",
            tagName: "picture",
            properties: {},
            children: [
              { type: "element", tagName: "source", properties: { type: "image/avif", srcSet: set("avif"), sizes: SIZES }, children: [] },
              { type: "element", tagName: "source", properties: { type: "image/webp", srcSet: set("webp"), sizes: SIZES }, children: [] },
              child,
            ],
          };
        }
        visit(child);
        return child;
      });
    };
    visit(tree);
  };
}
