---
title: "Getting Started with Corvus"
date: 2026-03-02
description: "A tour of the Corvus theme: callouts, code blocks, images, series, search and share images."
tags: ["hugo", "guides"]
---

Corvus is a small blog theme with no CSS framework and a few kilobytes of JavaScript. This post shows the main features.

## Callouts

{{< callout type="tip" >}}
Use callouts for tips, notes and warnings. **Markdown** works inside.
{{< /callout >}}

{{< callout type="warning" title="Back up first" >}}
A custom title replaces the type name.
{{< /callout >}}

> [!NOTE]
> GitHub-style alerts render as the same boxes.

## Code

Code blocks get a language label and a copy button:

```bash
hugo new content posts/my-post
hugo server -D
```

```yaml
params:
  article:
    showRelated: true
    sharingLinks: ["native", "linkedin", "bluesky", "copy"]
```

## Images

Images wider than the text column open full size when clicked:

![A gradient used as a placeholder image](example.png "Click to enlarge")

## Search

Press <kbd>/</kbd> anywhere to search titles, summaries, tags and post text.
