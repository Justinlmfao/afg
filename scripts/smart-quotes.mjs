// Turns straight quotes into typeset ones on the built pages: it's → it’s,
// "like this" → “like this”. Runs after every build, so the source files can
// be typed on an ordinary keyboard and every page still matches.
//
// Only the words on the page (and its title) change. Tags, attributes,
// scripts and styles are left alone.
import fs from 'node:fs';
import path from 'node:path';

const DIST = 'dist';
const files = fs
  .readdirSync(DIST, { recursive: true })
  .filter((f) => f.endsWith('.html'))
  .map((f) => path.join(DIST, f));

// A tag that starts a new line of text, so the next quote mark opens
const BLOCK = /^<\/?(p|h[1-6]|li|ul|ol|div|section|article|blockquote|dt|dd|td|th|tr|figcaption|summary|details|button|label|title|br|nav|main|header|footer)\b/i;

let changed = 0;
for (const file of files) {
  const html = fs.readFileSync(file, 'utf8');
  let before = ' '; // the character before the one being read, across tags
  const out = html
    .split(/(<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<!--[\s\S]*?-->|<[^>]+>)/)
    .map((part) => {
      if (part.startsWith('<')) {
        if (BLOCK.test(part)) before = ' ';
        return part;
      }
      return part
        .replace(/&#39;|&#x27;|&apos;/gi, "'")
        .replace(/&quot;|&#34;|&#x22;/gi, '"')
        .replace(/['"]|[^'"]+/g, (bit) => {
          if (bit !== "'" && bit !== '"') {
            before = bit.at(-1);
            return bit;
          }
          const opens = /[\s([{—–/“‘（「]/.test(before);
          before = bit === "'" ? (opens ? '‘' : '’') : opens ? '“' : '”';
          return before;
        });
    })
    .join('');
  if (out !== html) {
    fs.writeFileSync(file, out);
    changed++;
  }
}
console.log(`smart-quotes: ${changed} of ${files.length} pages typeset.`);
