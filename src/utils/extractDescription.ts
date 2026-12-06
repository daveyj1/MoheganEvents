// Pulls an event's description out of its web page's HTML.
//
// On each event page the description lives in:
//   <section class='eventDetailSection'> ...headings and paragraphs... </section>
//
// This file has no imports on purpose: it's shared by the app and by
// scripts/build-descriptions.ts, which runs in plain Node.

// Finds the description section in the page's HTML and turns it into plain text.
// It only works on a string, so it can be tested without a network request.
export function extractDescription(html: string): string | null {
  // The site uses single quotes here, but accept either kind to be safe.
  const start = html.search(/<section class=["']eventDetailSection["']>/);
  if (start === -1) return null;

  const end = html.indexOf('</section>', start);
  if (end === -1) return null;

  const text = htmlToText(html.slice(start, end));
  return text === '' ? null : text;
}

// A small HTML -> text converter. It's good enough for simple content
// (headings, paragraphs, lists, links), not for arbitrary web pages.
function htmlToText(html: string): string {
  return (
    decodeEntities(
      html
        // Drop <script> and <style> blocks along with everything inside them.
        .replace(/<(script|style)[\s\S]*?<\/\1>/gi, '')
        // HTML comments: <!-- ... -->
        .replace(/<!--[\s\S]*?-->/g, '')
        // Line breaks and the ends of block elements become new lines...
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<\/(p|div|h[1-6]|li|ul|ol|tr)>/gi, '\n')
        // ...and every other tag is removed.
        .replace(/<[^>]+>/g, ''),
    )
      .split('\n')
      // Collapse runs of spaces/tabs inside each line and trim the ends.
      .map((line) => line.replace(/[ \t ]+/g, ' ').trim())
      .join('\n')
      // At most one blank line between paragraphs.
      .replace(/\n{3,}/g, '\n\n')
      .trim()
  );
}

// Turns HTML entities like &amp; and &#8217; back into the characters they stand for.
const NAMED_ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  rsquo: '’',
  lsquo: '‘',
  rdquo: '”',
  ldquo: '“',
  ndash: '–',
  mdash: '—',
  hellip: '…',
  reg: '®',
  trade: '™',
  copy: '©',
};

function decodeEntities(text: string): string {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);?/gi, (match, code: string) => {
    if (code[0] === '#') {
      const isHex = code[1] === 'x' || code[1] === 'X';
      const number = parseInt(code.slice(isHex ? 2 : 1), isHex ? 16 : 10);
      return Number.isNaN(number) ? match : String.fromCodePoint(number);
    }
    return NAMED_ENTITIES[code.toLowerCase()] ?? match; // leave unknown ones as-is
  });
}
