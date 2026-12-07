---
status: accepted
---

# Let every AI crawler read the site, training crawlers included

ADHDoTECH wants Answer Engines to name it and describe it correctly (see [the GEO map, issue 14](https://github.com/ADHDoTECH/ADT-website/issues/14)). So `robots.txt` lets every crawler read the whole site. That includes the crawlers that collect text to train AI models (such as GPTBot, ClaudeBot, Google-Extended and CCBot), as well as the ones that fetch a page to answer a question. Many sites block training crawlers to keep their text out of models. We chose the opposite. A model that has learned what ADHDoTECH is can name it even when it doesn't search the web. And the public pages hold nothing we need to keep out: the Members Area is encrypted, and everything else is meant to be read.

## Consequences

- This can't be fully undone. A model keeps what it has learned from the site even if its crawler is blocked later. Blocking only stops new copies.
- Don't add `Disallow` rules for AI crawlers to `src/robots.txt` without revisiting this decision.
