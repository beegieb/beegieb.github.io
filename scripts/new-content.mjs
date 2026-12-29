#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const [, , kind, ...titleParts] = process.argv;

if (kind !== 'blog' && kind !== 'research') {
  console.error('Usage: node scripts/new-content.mjs <blog|research> "Title"');
  process.exit(1);
}

const rawTitle = titleParts.join(' ').trim();
if (!rawTitle) {
  console.error(
    `Please provide a title, e.g.:\n  npm run new:${kind === 'blog' ? 'post' : 'research'} -- "My Title"`,
  );
  process.exit(1);
}

const slug = rawTitle
  .toLowerCase()
  .replace(/[^a-z0-9\s-]/g, '')
  .trim()
  .replace(/\s+/g, '-')
  .replace(/-+/g, '-');

if (!slug) {
  console.error('Could not derive a valid filename slug from the provided title.');
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
const targetDir = path.join(process.cwd(), 'src', 'content', kind);
const targetFile = path.join(targetDir, `${slug}.md`);

if (fs.existsSync(targetFile)) {
  console.error(`File already exists: ${targetFile}`);
  process.exit(1);
}

const escapedTitle = rawTitle.replace(/"/g, '\\"');

const template =
  kind === 'blog'
    ? `---
title: "${escapedTitle}"
description: "One-sentence summary of this post."
pubDate: ${today}
tags: []
draft: true
---

Write your post here. Supports Markdown, syntax-highlighted code blocks, and LaTeX math ($x^2$).
`
    : `---
title: "${escapedTitle}"
summary: "Short overview of the research project and key findings."
date: ${today}
status: "active"
tags: []
repoUrl: "https://github.com/beegieb/${slug}"
# paperUrl: "https://arxiv.org/abs/..."
# demoUrl: "https://..."
draft: true
---

## Overview

Describe the problem, motivation, and key ideas.

## Code & Reproduction

Link to the open-source repository above using \`repoUrl\` in frontmatter.
`;

fs.mkdirSync(targetDir, { recursive: true });
fs.writeFileSync(targetFile, template, 'utf8');
console.log(`Created ${path.relative(process.cwd(), targetFile)}`);
console.log('Set draft: false in frontmatter when ready to publish.');
