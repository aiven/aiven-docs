// Remark plugin that adds FAQPage structured data (JSON-LD) to docs pages with
// an FAQ section, so search engines and LLM-based tools can read the questions
// and answers as question-answer pairs.
//
// A page gets the markup when it has a level-2 heading named "FAQ" or
// "Frequently asked questions". The section ends at the next level-1 or
// level-2 heading, or at <RelatedPages/>. Inside the section, the plugin reads
// questions in either of these formats:
// - A list item that starts with a bold question, followed by the answer:
//   - **Question?** Answer.
// - A level-3 heading with the question, followed by the answer paragraphs.
//
// The markup is generated from the visible content at build time, so it stays
// in sync with the page. It's added to the page head through the Docusaurus
// <Head> component and doesn't change the rendered page.

type MdastNode = {
  type: string;
  depth?: number;
  name?: string | null;
  value?: string;
  children?: MdastNode[];
  attributes?: unknown[];
};

type FaqEntry = {question: string; answer: string};

const FAQ_HEADING = /^(faq|frequently asked questions)$/i;

function toText(node: MdastNode): string {
  if (typeof node.value === 'string') {
    return node.value;
  }
  // Separate block-level children, such as paragraphs, with a space.
  const separator = node.type === 'listItem' || node.type === 'list' ? ' ' : '';
  return (node.children ?? []).map(toText).join(separator);
}

function normalize(text: string): string {
  return text.replace(/\s+/g, ' ').trim();
}

function isSectionEnd(node: MdastNode): boolean {
  return (
    (node.type === 'heading' && (node.depth ?? 0) <= 2) ||
    (node.type === 'mdxJsxFlowElement' && node.name === 'RelatedPages')
  );
}

function entryFromListItem(item: MdastNode): FaqEntry | null {
  const [first, ...rest] = item.children ?? [];
  const [lead, ...leadRest] = first?.children ?? [];
  if (first?.type !== 'paragraph' || lead?.type !== 'strong') {
    return null;
  }

  const question = normalize(toText(lead));
  const answer = normalize(
    [toText({type: 'paragraph', children: leadRest}), ...rest.map(toText)].join(
      ' ',
    ),
  );
  return question && answer ? {question, answer} : null;
}

function extractFaq(section: MdastNode[]): FaqEntry[] {
  const entries: FaqEntry[] = [];
  let current: {question: string; answer: string[]} | null = null;

  const flush = () => {
    const answer = normalize(current?.answer.join(' ') ?? '');
    if (current && answer) {
      entries.push({question: current.question, answer});
    }
    current = null;
  };

  for (const node of section) {
    if (node.type === 'heading' && node.depth === 3) {
      flush();
      current = {question: normalize(toText(node)), answer: []};
    } else if (current) {
      if (node.type === 'heading') {
        flush();
      } else {
        current.answer.push(toText(node));
      }
    } else if (node.type === 'list') {
      for (const item of node.children ?? []) {
        const entry = entryFromListItem(item);
        if (entry) {
          entries.push(entry);
        }
      }
    }
  }
  flush();

  return entries;
}

function jsonLdNode(entries: FaqEntry[]): MdastNode {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: entries.map(({question, answer}) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {'@type': 'Answer', text: answer},
    })),
  };
  // Escape "<" so the content can't close the script element early.
  const json = JSON.stringify(data).replace(/</g, '\\u003c');

  return {
    type: 'mdxJsxFlowElement',
    // Docusaurus provides Head to MDX content, so no import is needed.
    name: 'Head',
    attributes: [],
    children: [
      {
        type: 'mdxJsxFlowElement',
        name: 'script',
        attributes: [
          {type: 'mdxJsxAttribute', name: 'type', value: 'application/ld+json'},
        ],
        children: [{type: 'text', value: json}],
      },
    ],
  };
}

export default function remarkFaqStructuredData() {
  return (tree: MdastNode): void => {
    const children = tree.children ?? [];
    const start = children.findIndex(
      (node) =>
        node.type === 'heading' &&
        node.depth === 2 &&
        FAQ_HEADING.test(normalize(toText(node))),
    );
    if (start === -1) {
      return;
    }

    const rest = children.slice(start + 1);
    const end = rest.findIndex(isSectionEnd);
    const entries = extractFaq(end === -1 ? rest : rest.slice(0, end));
    if (entries.length > 0) {
      children.push(jsonLdNode(entries));
    }
  };
}
