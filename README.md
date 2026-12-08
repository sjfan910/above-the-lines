# Study Hub

Quizlet-style studying for my classes. Open the site, pick a class, then:

- **Learn**: each card asks for the answers; misses come back until every card is right in two separate rounds. New cards start with a tracing round (type over the grey text).
- **Flashcards**: flip, sort into "know it" / "still learning".
- **Fill-in pages**: *Read* (key terms underlined), *Key words* (fill in the underlined terms), *Full page* (write the whole page from memory, with a word-by-word diff when you check).
- **Quiz**: multiple choice, matching, short and long written, true/false, filtered by topic.

Progress is saved in the browser, separately for each class.

## Classes

**INTA 2050 · Introduction to Global Development** (Fall 2026): the 17 UN Sustainable Development Goals.
- Name and goal statement of every SDG, worded as on [sdgs.un.org/goals](https://sdgs.un.org/goals)
- The Lecture 23 facts for each SDG
- A description of each SDG (250 words max) with its key terms, targets and indicators underlined

## Editing

```
src/app.html          shell: Learn engine, class picker, routing
src/pages.js          fill-in pages
src/flashcards.js     flashcards
src/trace.js          tracing round
src/quiz.js           quiz engine
src/courses/*.js      one file (plus optional .data.js) per class
```

Build `index.html` after any change, then commit and push (Vercel deploys from `main`):

```
node tools/build.mjs
```

### Adding a class

Add `src/courses/<id>.js` that calls `COURSES.push({...})` with `id`, `code`, `name`, `topic`, `term`, optional `exam`, `fields`, `groups`, `sets` (each entry: `id`, `lines:[{t, a}]`, optional `num`, `title`, `html`, `reveal`, `color`), optional `pages` (blocks using `{key term}` markup) and optional `quiz` (`topics`, `items`, `bank()`). See `inta2050.js`.
