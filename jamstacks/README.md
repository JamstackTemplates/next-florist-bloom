# Optional publishing assets

When preparing a `next-type-style` website for the gallery, create `jamstacks/config.json` using the
gallery name, description, type and style from the site's plan:

```json
{
  "name": "Gallery name",
  "description": "Gallery description",
  "tech": "next",
  "type": "type",
  "style": "style",
  "internal": false,
  "components": ["support-form"],
  "configFile": "site.config.json",
  "screenshots": {
    "light": "jamstacks/home-light.jpg",
    "dark": "jamstacks/home-dark.jpg",
    "theme": { "strategy": "media" }
  }
}
```

After implementing the design, generate light/dark screenshots and their report with the portal's
`tools/template-screenshots/capture.mjs`, then run `node --test jamstacks/config.test.mjs`.

Customer websites can delete this entire directory. Normal tests, builds and the Pages workflow do not read it.

## Website setup

`setup.json` describes the setup form and binds each field to a reviewed property or source literal. Use `jsxText` for text in JSX or a quoted JSX attribute, and `tsValue` for a complete TypeScript literal written with JSON syntax. Grouped answers can be captured from a reviewed string and projected into multiple ordinary source fragments. Source projections join and escape values and can omit a fragment when its fields are empty. Related copy uses exact `textReplacements` activated by changed answers. An explicit answer takes precedence over a related-copy rule for the same literal. The generated site renders the rewritten files with its ordinary components. After setup edits, refresh the reviewed file hashes in `setup.json` and its SHA-256 in `config.json`. Run `node --test jamstacks/config.test.mjs` before publishing.
