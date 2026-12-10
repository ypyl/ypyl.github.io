# Post review notes (Firefox extension)

Select text on a post, say what is wrong with it, then copy every open note as one prompt.

Works on `https://ypyl.github.io` and on the local Jekyll preview (`http://localhost:4000` or any `http://127.0.0.1` port).

## Install

1. Open `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on…**
3. Pick `review-extension/manifest.json`.

Temporary add-ons disappear when Firefox restarts; load it again after a restart. They also keep running the old code after an edit: reload it in `about:debugging` to pick up a change. Notes survive both, because they live in `browser.storage.local` under the key `reviewComments`, tied to the add-on id `review-notes@ypyl.github.io`.

## Use

1. Select a sentence or paragraph on the page. A small **+ Note** button appears above the selection.
2. Click it, type what is wrong, and press **Save note** (or Enter). Shift+Enter adds a line inside the note.
3. The panel in the bottom right lists every note, grouped by page, with *This page* first. **Hide** collapses it to a pill showing the count.
4. **Copy prompt** puts the whole set on the clipboard as Markdown, ready to paste into the agent session.

Each note stores the selected quote, your comment, the nearest heading it sat under, the page path and full URL, and a timestamp. The checkbox marks a note handled: handled notes stay in the list but are left out of the prompt. The **×** deletes one; **Clear** deletes all at once, with no confirmation, and the toast reports how many went.

## Prompt shape

```
Fix the issues I flagged while reviewing the site. Each item quotes the text I selected and my note about it. Fix only what is listed, keep the rest of the post as it is.

## Post title
URL: https://ypyl.github.io/ai/2026/12/05/...

1. Quote: "selected text"
   Note: what is wrong
   Place: heading the text sat under
```

The page path in each heading is what you need to find the file: `/ai/2026/12/05/<slug>.html` maps to `_posts/<date>-<slug>.md`.

## Notes

- Notes are per browser profile, not synced. They never leave the machine except in the prompt you copy.
- The selected text is captured as text, not as a live highlight: reopening the page does not re-mark it.
- The UI lives in a shadow root, so the site's CSS cannot reach it and it cannot leak styles into the page.
- If a paragraph has no heading above it, `Place` falls back to the start of that paragraph.
