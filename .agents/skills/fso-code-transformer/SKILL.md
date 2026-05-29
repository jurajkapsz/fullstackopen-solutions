---
name: fso-code-transformer
description: Specialized logic to transform Full Stack Open <code> elements into semantic Markdown code blocks with line highlighting detection.
---

# FSO Code Transformer

Your task is to convert a specific HTML `<code>` block into a Markdown-formatted code block.

## 1. Scope & Isolation

- **Target:** Process ONLY the content inside the `<code>` tag.
- **Exclude:** Ignore any sibling elements like `<button>`, `<span>` outside the code block, or other UI components within the parent container.

## 2. Transformation Logic

1. **Language Detection:**
   - Inspect the `class` attribute of the `<code>` tag (e.g., `language-javascript`).
   - Use the identifier (e.g., `javascript`, `css`) for the Markdown code fence.
   - Default to `text` if no language is found.

2. **Line Processing:**
   - Iterate through every line within the `<code>` block.
   - **Highlighting:** If a line is wrapped in a `<span class="gatsby-highlight-code-line">`, append a `+` comment to the end of that specific line.
   - **Comment Syntax:**
     - JS/TS/JSX/TSX: `// +`
     - CSS: `/* + */`
     - HTML: `<!-- + -->`
     - Other: `# +`

3. **Cleanup:**
   - **Strip Tokens:** Remove all `<span class="token ...">` tags. Retain only the raw text content within them.
   - **Preserve Whitespace:** Do not trim leading indentation or modify original spacing.

## 3. Output Format

- Provide **only** the resulting Markdown code block.
- Do not include any introductory text or explanations.

**Input HTML:**
[HTML Fragment Provided by Agent]
