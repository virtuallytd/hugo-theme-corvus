---
title: "Markdown Reference"
date: 2026-02-10
description: "How headings, lists, tables, quotes, footnotes and other Markdown elements look in Corvus."
tags: ["guides"]
---

## Text

Regular text with **bold**, *italic*, `inline code` and a [link](https://gohugo.io/). Press <kbd>Ctrl</kbd> + <kbd>C</kbd> to copy. Footnotes work too[^1].

## Lists

1. First step
2. Second step
   - A nested point
   - Another one
3. Third step

## Table

| Setting | Default | What it does |
| --- | --- | --- |
| `showRelated` | `true` | Related posts at the end of articles |
| `showSharing` | `true` | Share buttons |
| `timeline` | `true` | Timeline layout for archives |

## Quote

> Simplicity is prerequisite for reliability.

## Collapsible section

<details>
<summary>Show the full output</summary>

```text
Start building sites …
Total in 120 ms
```
</details>

## Definition list

Static site
: A site built ahead of time into plain HTML files.

Page bundle
: A folder holding a page's `index.md` and its images.

[^1]: Footnotes are collected at the end of the post.
