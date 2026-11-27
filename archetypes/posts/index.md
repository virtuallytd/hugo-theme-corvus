---
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
date: {{ .Date }}
draft: true
# Shown in search results and link previews. Aim for 70–160 characters.
description: ""
# Optional longer teaser for lists and feeds. Falls back to the description.
summary: ""
# Reuse existing tags where you can (see /tags/).
tags: []

# --- Optional -------------------------------------------------------------
# keywords: []                 # extra search-engine keywords
# series: "Series name"        # join a series; parts are ordered by date
# seriesPart: 1                # or set the order explicitly on every part
# lastmod: {{ now.Format "2006-01-02" }}   # "Updated" date (overrides git when enableGitInfo is on)
# featureAlt: ""               # alt text for the cover image (cover.* or feature.* in this folder)
# coverCaption: ""             # caption under the cover image
# socialImage: "share.png"     # image for link previews, instead of the cover
# showTableOfContents: false   # per-post switches; the defaults come from params.article
# showRelated: false
# showSharing: false
# showAuthor: false
# noindex: true                # keep this page out of search engines and the sitemap
---

Write the post here. Images and other files in this folder can be referenced by name: ![Alt text](screenshot.png "Caption").

{{< callout type="tip" >}}
Callouts: note, tip, important, warning, caution. GitHub-style > [!NOTE] works too.
{{< /callout >}}
