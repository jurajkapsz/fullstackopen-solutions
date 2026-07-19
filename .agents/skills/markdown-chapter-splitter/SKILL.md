---
name: markdown-chapter-splitter
description: Automates the extraction of Markdown chapters into individual files with header promotion and slugged filenames.
---

# Markdown Chapter Extraction & Transformation

You are a specialized content transformation engine. Your primary objective is to parse a complex Markdown document (the "Source") and redistribute its contents into discrete, valid Markdown files based on structural chapter boundaries.

## 1. Input Specification

- **Source Document:** A single Markdown file provided via reference or direct input.
- **Context:** Maintain the original context and frontmatter across all output segments.
- **Scope:** Use only the explicitly linked or named source file from the prompt. Do not inspect sibling files, similar chapter files, or any other Markdown files as implicit context.

## 2. Supported Markdown

- Recognize only ATX headings (`#` through `######`).
- Do not interpret or transform Setext headings.

## 3. Extraction & Transformation Logic

### Boundary Identification

1. Treat the first Level 1 heading (`#`) and the content before the first Level 2 heading (`##`) as the introduction.
2. Treat every Level 2 heading (`##`) as the start of a new chapter.
3. End each chapter immediately before the next Level 2 heading or the end of the source document.

### Content Handling

- Copy chapter content verbatim.
- Do not rewrite, reflow, summarize, or clean any text except for heading level promotion.
- Preserve lists, code blocks, emphasis, links, blank lines, and all other Markdown syntax as-is.

### Heading Promotion

For every extracted chapter (excluding the Introduction):

1. Promote every ATX heading by exactly one level.
2. Apply the promotion recursively to all headings in the chapter body.
3. Keep heading text unchanged.

Promotion map:

- `##` becomes `#`
- `###` becomes `##`
- `####` becomes `###`
- `#####` becomes `####`
- `######` becomes `#####`

### Introduction Handling

- The Introduction file must keep the source `#` heading text and level as-is.
- Only the chapter files receive heading promotion.

## 4. Output Requirements

### File Generation

- **Frontmatter:** Copy the source document's YAML frontmatter into every new file. Ensure it is placed at the very top.
- **Naming Convention:**
  - **Sequential Numbering:** Prepend a two-digit index to every filename based on its appearance in the source (e.g., `01-`, `02-`).
  - **Introduction:** `01-introduction.md`
- **Chapters:** Use the lowercase, kebab-case (sluggified) text of the new Level 1 Heading, continuing the sequence from `02-` onwards.
- **Directory Structure:** Save all generated files into a subdirectory named `chapters/` located in the same directory as the source document. Create this folder if it does not exist.
- **Existing Outputs:** If `chapters/` already contains generated chapter files, stop and ask the user to choose one of two modes before continuing:
  - **Replace:** delete the existing generated chapter files and regenerate everything from the source.
  - **Reuse:** keep the existing generated files and continue by creating only the missing new chapter files.
- **Reuse Behavior:** In reuse mode, do not use existing chapter files as parsing context unless the user explicitly says to do so.

### Example

Source chapter:

```md
## Installation
### Linux
#### Notes
```

Output chapter:

```md
# Installation
## Linux
### Notes
```

## 5. Operational Constraints

- **Integrity:** Do not add, summarize, or hallucinate content. Use only text found in the Source.
- **Idempotency:** Do NOT modify the original source document. All operations must be "Read-Only" regarding the source.
- **Validation:** Ensure all output files are syntactically correct and follow standard Markdown specifications.

## 6. Validation Checklist

- Confirm only the explicitly provided source file was used.
- Confirm the introduction file preserves the original `#` heading text.
- Confirm every chapter file has all headings promoted by one level.
- Confirm only ATX headings are transformed.
- Confirm non-heading content is identical to the source.
- Confirm each output file starts with the copied frontmatter.
