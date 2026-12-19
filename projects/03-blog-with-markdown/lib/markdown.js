/**
 * WHAT:  A small Markdown to React converter (headings, paragraphs, lists, quotes, code, links).
 * WHY:   "Render markdown" is a favourite interview task. The point is to show you know that
 *        building React ELEMENTS (not an HTML string) keeps the page safe from XSS.
 * HOW:
 *   1. Block pass: walk the lines and group them into blocks (heading, list, code, paragraph...).
 *   2. Inline pass: inside a block, find `code`, **bold**, *italic* and [links](url) with one regex.
 *   3. Everything becomes React elements. React escapes text, so <script> in a post is shown as text.
 * EDGE CASES: unclosed code fence, Windows line endings, javascript: links, empty input.
 * NOT SUPPORTED: nested lists, tables, images, raw HTML. In production use a library
 *   (marked, markdown-it or remark) and sanitise the output.
 * INTERVIEW TIP: say "I would use a library in production, this shows I understand how it works".
 */

// Only these link targets are allowed. COMMON MISTAKE: allowing "javascript:alert(1)" links (XSS).
const SAFE_LINK = /^(https?:\/\/|\/|#|mailto:)/i;

// One regex finds every inline token. Each alternative has its own capture group:
//   1 = `code`, 2 = **bold**, 3 = *italic*, 4 + 5 = [text](url)
const INLINE = /`([^`]+)`|\*\*([^*]+)\*\*|\*([^*]+)\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

function renderInline(text, keyPrefix) {
  const nodes = [];
  let last = 0;
  let match;
  INLINE.lastIndex = 0; // a global regex remembers its position, so always reset it
  while ((match = INLINE.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index)); // plain text before the token
    const key = `${keyPrefix}-${match.index}`;
    if (match[1] !== undefined) nodes.push(<code key={key}>{match[1]}</code>);
    else if (match[2] !== undefined) nodes.push(<strong key={key}>{match[2]}</strong>);
    else if (match[3] !== undefined) nodes.push(<em key={key}>{match[3]}</em>);
    else if (SAFE_LINK.test(match[5])) nodes.push(<a key={key} href={match[5]}>{match[4]}</a>);
    else nodes.push(match[4]); // unsafe link: keep the words, drop the link
    last = match.index + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

// Does this line start a new block? Used to know where a paragraph ends.
const isBlockStart = (line) =>
  /^(#{1,3})\s/.test(line) || /^```/.test(line) || /^>\s?/.test(line) || /^[-*]\s+/.test(line) || /^\d+\.\s+/.test(line) || /^---+$/.test(line);

export function renderMarkdown(source) {
  // STEP 1: normalise line endings so files saved on Windows (\r\n) parse the same way.
  const lines = String(source ?? "").replace(/\r\n/g, "\n").split("\n");
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const key = `b${blocks.length}`;

    // Blank line: just a separator.
    if (!line.trim()) {
      i++;
      continue;
    }

    // STEP 2: fenced code block. Everything until the closing fence is shown as-is.
    if (line.startsWith("```")) {
      const code = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) code.push(lines[i++]);
      i++; // skip the closing fence (if the fence never closes we simply reach the end)
      blocks.push(
        <pre key={key}>
          <code>{code.join("\n")}</code>
        </pre>
      );
      continue;
    }

    // STEP 3: headings. The page title is the h1, so "#" in a post becomes an h2.
    const heading = /^(#{1,3})\s+(.*)$/.exec(line);
    if (heading) {
      const Tag = `h${heading[1].length + 1}`;
      blocks.push(<Tag key={key}>{renderInline(heading[2], key)}</Tag>);
      i++;
      continue;
    }

    // Horizontal rule.
    if (/^---+$/.test(line)) {
      blocks.push(<hr key={key} />);
      i++;
      continue;
    }

    // Block quote: consecutive lines that start with ">".
    if (/^>\s?/.test(line)) {
      const quote = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) quote.push(lines[i++].replace(/^>\s?/, ""));
      blocks.push(<blockquote key={key}>{renderInline(quote.join(" "), key)}</blockquote>);
      continue;
    }

    // Lists: "- item" or "1. item". One list = consecutive lines of the same kind.
    const unordered = /^[-*]\s+/.test(line);
    if (unordered || /^\d+\.\s+/.test(line)) {
      const marker = unordered ? /^[-*]\s+/ : /^\d+\.\s+/;
      const items = [];
      while (i < lines.length && marker.test(lines[i])) items.push(lines[i++].replace(marker, ""));
      const List = unordered ? "ul" : "ol";
      blocks.push(
        <List key={key}>
          {items.map((item, n) => (
            <li key={n}>{renderInline(item, `${key}-${n}`)}</li>
          ))}
        </List>
      );
      continue;
    }

    // STEP 4: paragraph. Collect lines until a blank line or the start of another block.
    const paragraph = [];
    while (i < lines.length && lines[i].trim() && !(paragraph.length > 0 && isBlockStart(lines[i]))) {
      paragraph.push(lines[i++]);
    }
    blocks.push(<p key={key}>{renderInline(paragraph.join(" "), key)}</p>);
  }

  return blocks;
}
