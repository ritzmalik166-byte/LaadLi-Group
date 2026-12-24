// Keep bookmarks from the previous .html website working on static hosts.
import { access, writeFile } from "node:fs/promises";

const redirects = {
  "our-story": "about",
  "our-leadership": "leadership",
  ...Object.fromEntries([
    "about", "directors-message", "why-trust-us", "careers", "contact",
    "disclaimer", "privacy-policy", "terms-of-use",
  ].map(name => [name, name])),
  ...Object.fromEntries(["govindvan", "shyamavan", "heights", "radhavan"]
    .map(name => [`laadli-${name}`, `projects/laadli-${name}`])),
};

for (const [from, to] of Object.entries(redirects)) {
  const path = `/${to}/`;
  await access(`out${path}index.html`);
  await writeFile(`out/${from}.html`, `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>Laadli Group</title><link rel="canonical" href="${path}">
<script>location.replace("${path}" + location.search + location.hash)</script>
<meta http-equiv="refresh" content="0;url=${path}"></head>
<body><a href="${path}">Continue to Laadli Group</a></body></html>\n`);
}
