# Full Stack Open Curriculum

This directory contains a local Markdown version of the [fullstackopen.com](https://fullstackopen.com/) online course material, intended for inclusion in AI prompt contexts as needed.

## Collecting Content

### General Setup

- To retrieve and format course pages, use a local AI agent with `SKILLS` support.
- Defined skills are located in the `.agents/skills/` directory.
- A low-tier AI model, such as Gemini 3.1 Flash-Lite, is usually sufficient for this task.

### Ingestion Prompt

```txt
Download FSO page <URL> and process it into markdown.
Authors: <NAME, LINK>.
Letter: <PART_LETTER>.
[Part: <NUMBER> (default: value obtained from URL).]
[License: <LICENSE> (defaults to "Creative Commons BY-NC-SA 3.0").]
```

#### Example

```txt
Download FSO page https://fullstackopen.com/en/part1/introduction_to_react and process it into markdown. Authors: "Matti Luukkainen, https://github.com/mluukkai". Letter: "a".
```

#### Note

Manual review of the parsed markdown is advised.

### Segmentation By Chapters

To target specific sections in subsequent prompts more effectively, you can split a reviewed Markdown file into additional chapter files using the following prompt:

```txt
Split <PATH_TO_FILE> into chapters.
```

#### Example

```txt
Split @curriculum/part0/a/general-info.md into chapters.
```

## Course Material Licensing

All processed content includes original licensing information and author attribution in the file frontmatter. If you identify any discrepancies or missing metadata, please open an issue.
