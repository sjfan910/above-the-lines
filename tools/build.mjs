// Builds index.html from src/. Usage: node tools/build.mjs
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const root = new URL('..', import.meta.url);
const R = p => readFileSync(new URL(p, root), 'utf8');

const SITE = 'https://above-the-lines.vercel.app';
const HEAD_TAGS = `<meta name="description" content="Quizlet-style Learn, flashcards, fill-in pages and quizzes for my classes.">
<meta property="og:type" content="website">
<meta property="og:url" content="${SITE}/">
<meta property="og:title" content="Study Hub">
<meta property="og:description" content="Learn mode, flashcards, fill-in pages and quizzes. INTA 2050: the 17 UN SDGs.">
<meta property="og:image" content="${SITE}/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Study Hub">
<meta name="twitter:image" content="${SITE}/og.png">
<meta name="theme-color" content="#0b1238">
<link rel="icon" type="image/png" href="/favicon.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">`;

// every course: all *.data.js files first (shared data), then the course files that use them
const cdir = new URL('src/courses/', root);
const files = readdirSync(cdir).filter(f => f.endsWith('.js'))
  .sort((a, b) => (a.endsWith('.data.js') ? 0 : 1) - (b.endsWith('.data.js') ? 0 : 1) || (a < b ? -1 : 1));
const courses = files.map(f => R('src/courses/' + f)).join('\n');

const parts = {
  __HEAD_TAGS__: HEAD_TAGS,
  __CSS__: R('src/base.css') + R('src/extra.css'),
  __COURSES__: courses.replace(/<\/script/gi, '<\\/script'),
  __TRACE__: R('src/trace.js'),
  __FLASHCARDS__: R('src/flashcards.js'),
  __PAGES__: R('src/pages.js'),
  __QUIZ__: R('src/quiz.js'),
};
let html = R('src/app.html');
for (const [k, v] of Object.entries(parts)) {
  if (!html.includes(k)) { console.error('Missing placeholder', k); process.exit(1); }
  html = html.replace(k, () => v);
}
writeFileSync(new URL('index.html', root), html);
console.log('Wrote index.html', html.length, 'bytes ·', files.join(', '));
