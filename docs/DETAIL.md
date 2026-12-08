# Multi-message Actions (多消息选择与操作)

This DSH Web client plugin adds a **text-free selection checkbox** to both questions and answers, styled exactly like the existing action icons (copy / re-ask / re-edit). Selecting items reveals a compact action bar at the top of the page.

## What it does

- **Question row**: after the built-in copy / re-ask / re-edit icons and a small separator, a checkbox icon appears. Selecting a question also selects its paired answer in the same turn.
- **Answer row**: a checkbox icon appears in the assistant action row (next to copy / branch). Selecting an answer is independent.
- Once anything is selected, a top action bar slides in with:
  - **Quote here** — inserts the selected text into the current composer as quotes (`inputActions.insertQuote`).
  - **Share to session** — sends the selected text to another conversation via `sessions.using(...).prompt(..., 'queue')`.
  - **Export Markdown** — downloads a `.md` file containing the selected questions and answers.
  - **Clear** — cancels the selection.

## How it fits into DSH

- The checkbox on questions is contributed by re-implementing the `conversation.chat.node` renderer for the `user` key, keeping the built-in copy / re-ask / re-edit behaviour and adding one more icon of identical size, color and hover style. This replaces another plugin that also owns the `user` renderer (e.g. requery-actions); installing both means only the last one wins.
- The answer checkbox uses the `conversation.chat.assistant-actions` list slot.
- The top action bar uses the `conversation.composer.dock` slot and portals a fixed overlay to `document.body`.
- All visible labels are localized (Chinese, English, Japanese, Spanish, French, German, Russian, Portuguese); selection state is in memory and resets on page reload.

## Data boundaries

Only plain text blocks are captured (question content blocks of `type: 'text'`, answer blocks of `kind: 'text'`). Images, files, tool output, reasoning, and streaming partial text are not included in quotes, shares or exports.
