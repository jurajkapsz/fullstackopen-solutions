# Full Stack Open

My solutions for the University of Helsinki’s [Full Stack Open (FSO) course](https://fullstackopen.com/).

## Convention

- I use a single git repository for all FSO exercises, following [conventional commit messages](https://www.conventionalcommits.org/).
- Throughout the exercises, I use semantic HTML and consider basic accessibility and UX principles where appropriate. I also aim to follow best practices for code consistency and readability.
- While I have prior web development experience, I closely follow the scope of the course material to stay aligned with the curriculum and intended learning experience.

## Git hooks

This repository includes version-controlled Git hooks in `.githooks/`.

Enable them with:

```bash
git config core.hooksPath .githooks
```

### commit-msg

When a commit subject ends with "exercise solution", indicating an exercise solution commit, the commit message must include a non-empty body with a short description of the exercise or extra context.

Example:

```txt
feat(part4): implement 4.1 exercise solution

Implement the bloglist app based on the given blueprint code.
```

## AI Usage

- I use AI tools to support and enhance my learning, as well as to familiarize myself with the tools and services themselves.
- I do not use AI for code generation; I use it only for code reviews and further explanations.
- To improve the efficiency of AI interactions, I have converted the FSO course material into a local, idiomatic Markdown format, see [curriculum README](./curriculum/README.md).
