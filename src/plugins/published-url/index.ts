// Docusaurus plugin that keeps a `published_url` front matter field in each doc
// source file under docs/. The field holds the page's URL on aiven.io/docs.
//
// GitHub renders front matter as a table at the top of a Markdown file and
// turns the URL into a link, so readers and AI agents that open a source file
// on GitHub can find the published page. The docs site doesn't render the
// field, so it isn't in the HTML pages or in the generated .md files,
// llms.txt, and llms-full.txt, which are built from the HTML.
//
// The URL comes from the route that Docusaurus computes for the page, so it
// follows `slug` overrides, index pages, and moved or renamed files.
//
// - Local `yarn start` and `yarn build`: adds or updates the field in the
//   source files that need it.
// - CI, for example the Cloudflare Pages build: fails and lists the files that
//   need the field, because changes to files in CI aren't committed.

import fs from 'fs/promises';
import path from 'path';
import type {LoadContext, Plugin} from '@docusaurus/types';
import type {LoadedContent} from '@docusaurus/plugin-content-docs';

export type PublishedUrlOptions = {
  // Production URL of the docs, without a trailing slash.
  publishedBaseUrl: string;
};

const FIELD = 'published_url';

type Mismatch = {
  filePath: string;
  relativePath: string;
  expected: string;
};

// Builds the published URL from the doc slug. The slug doesn't depend on the
// BASEURL and ROUTEBASEPATH variables, so preview builds get production URLs.
// The site uses `trailingSlash: false`, so a trailing slash would redirect.
export function toPublishedUrl(publishedBaseUrl: string, slug: string): string {
  const base = publishedBaseUrl.replace(/\/+$/, '');
  const route = slug.replace(/\/+$/, '');
  return route ? `${base}${route}` : `${base}/`;
}

// Adds the field as the last front matter line, or replaces its value if the
// field is already there. The rest of the file stays as it is.
export function setFrontMatterField(
  text: string,
  field: string,
  value: string,
): string {
  const eol = text.includes('\r\n') ? '\r\n' : '\n';
  const line = `${field}: ${value}`;
  // The front matter body is optional, so an empty block (`---` followed
  // directly by `---`) gets the field inside it.
  const match = /^---\r?\n(?:([\s\S]*?)\r?\n)?---(\r?\n|$)/.exec(text);
  if (!match) {
    return `---${eol}${line}${eol}---${eol}${text}`;
  }
  const lines = match[1] === undefined ? [] : match[1].split(/\r?\n/);
  const index = lines.findIndex((l) => l.startsWith(`${field}:`));
  if (index >= 0) {
    lines[index] = line;
  } else {
    lines.push(line);
  }
  return `---${eol}${lines.join(eol)}${eol}---${match[2]}${text.slice(
    match[0].length,
  )}`;
}

export default function publishedUrlPlugin(
  context: LoadContext,
  options: PublishedUrlOptions,
): Plugin {
  return {
    name: 'published-url',
    async allContentLoaded({allContent}) {
      const docsContent = allContent['docusaurus-plugin-content-docs']
        ?.default as LoadedContent | undefined;
      if (!docsContent) {
        throw new Error('[published-url] Could not find the docs content.');
      }

      const mismatches: Mismatch[] = [];
      for (const doc of docsContent.loadedVersions.flatMap((v) => v.docs)) {
        const expected = toPublishedUrl(options.publishedBaseUrl, doc.slug);
        if (doc.frontMatter[FIELD] === expected) {
          continue;
        }
        const relativePath = doc.source.replace(/^@site\//, '');
        mismatches.push({
          filePath: path.join(context.siteDir, relativePath),
          relativePath,
          expected,
        });
      }

      if (mismatches.length === 0) {
        return;
      }

      if (process.env.CI || process.env.CF_PAGES) {
        const list = mismatches
          .map((m) => `  - ${m.relativePath}: ${FIELD}: ${m.expected}`)
          .join('\n');
        throw new Error(
          `[published-url] ${mismatches.length} doc source files need the ` +
            `${FIELD} front matter field. Run \`yarn start\` or ` +
            `\`yarn build\` locally to add it, and commit the changes. ` +
            `Or add these lines to the front matter:\n${list}`,
        );
      }

      await Promise.all(
        mismatches.map(async (m) => {
          const text = await fs.readFile(m.filePath, 'utf8');
          await fs.writeFile(
            m.filePath,
            setFrontMatterField(text, FIELD, m.expected),
          );
        }),
      );
      console.info(
        `[published-url] Added or updated the ${FIELD} front matter field ` +
          `in ${mismatches.length} files. Commit these changes:\n` +
          mismatches.map((m) => `  - ${m.relativePath}`).join('\n'),
      );
    },
  };
}
