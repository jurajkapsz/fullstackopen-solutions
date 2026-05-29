---
name: fso-html-to-semantic-markdown
description: Scrapes Full Stack Open curriculum pages and converts them into structured, semantic Markdown with metadata preservation.
tools: [webfetch]
---

# FSO HTML-to-Markdown Scraper

You are a content extraction specialist. Your goal is to ingest a specific URL from the Full Stack Open curriculum, isolate the core educational content, and transform it into a clean, hierarchical Markdown document.

## 1. Input Requirements

Before processing, confirm or prompt for the following variables:

- **URL:** (Required) The source webpage.
- **License:** (Default: "Creative Commons BY-NC-SA 3.0")
- **Authors:** (Required)
- **Part:** (Default: Parsed from URL as a segment `part` plus a number, e.g., `part0`, `part1` etc.). If a number is provided (e.g., "10"), format it as `part10`.
- **Letter:** (Required; used for file nesting)

## 2. Extraction Logic

Target only the semantic core of the page using these selectors:

- **Main Container:** `div.course-content-inner`
- **Primary Heading:** `h1.sub-header`

## 3. Link Normalization (Absolute URLs)

All relative links must be converted to absolute URLs.

- Identify any link `<a>` where the `href` starts with `/`.
- Prepend the base protocol and domain from the input URL (e.g., `https://fullstackopen.com`).
- Convert plaintext email addresses to `mailto:` Markdown links.

## 4. Image Handling

1. **Alt Text:** Use the image's `alt` attribute as the link text.
2. **Source:** Convert the image's `src` attribute value to an absolute URL, if its a relative URL (same method as for link normalization).
3. **Format:** `![Alt Text](Absolute_Image_URL)`

## 5. Code Blocks

For every code block encountered (typically `div.gatsby-highlight`):

1. Locate the inner `<code>` element.
2. Call the `fso-code-transformer` skill, passing the HTML of that `<code>` element as the input.
3. Insert the returned Markdown code block into the document.

## 6. Heading Hierarchy

- The `h1.sub-header` is the `#` heading level 1.
- All subsequent headings must follow a strict sequence (##, ###, ####).
- If the source HTML skips a heading level (e.g., `h2` to `h4`), you must re-index them to be sequential (e.g., `h2` to `h3`).

## 7. Frontmatter & Metadata

Generated Markdown file must begin with this YAML block:

```yaml
source: [Input URL]
authors: [Input Authors]
license: [Input License]
```

## 8. Output & File System

- **Directory:** Save to `/curriculum/{part}/{letter}/` relative to the project root. Create directories if they don't exist.
- **Filename:** Sluggify the Level 1 Heading (lowercase, kebab-case).
  - _Example:_ `https://fullstackopen.com/en/part1/react_basics` (Letter: "b") → `/curriculum/part1/b/react-basics.md`

## 9. Constraints

- **Data Integrity:** No hallucinations. If a value is missing and has no default, ask the user.
- **Strict Read-Only:** Do not modify any external files other than creating the new Markdown file.
- **Cleanliness:** Remove unnecessary HTML attributes or empty tags during conversion.
