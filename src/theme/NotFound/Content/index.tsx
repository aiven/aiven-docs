import React from 'react';
import clsx from 'clsx';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {PageMetadata} from '@docusaurus/theme-common';
import Heading from '@theme/Heading';
import type {Props} from '@theme/NotFound/Content';

// The docs plugin serves every path under the base URL, so a missing page
// renders only this component, not the NotFound page that sets the title.
// Set the title and the robots meta tag here so every 404 response has them.
// Doc page links use /docs/ paths, like other components, because the docs
// route base path differs between production and preview builds. Search and
// llms.txt are served from the base URL, so they use useBaseUrl.
export default function NotFoundContent({className}: Props): JSX.Element {
  const searchUrl = useBaseUrl('search');
  const llmsTxtUrl = useBaseUrl('llms.txt');

  return (
    <>
      <PageMetadata title="Page not found" />
      <Head>
        <meta name="robots" content="noindex" />
      </Head>
      <main className={clsx('container margin-vert--xl', className)}>
        <div className="row">
          <div className="col col--6 col--offset-3">
            <Heading as="h1" className="hero__title">
              Page not found
            </Heading>
            <p>
              The page you're looking for doesn't exist or has moved. To find
              what you need, try one of the following:
            </p>
            <ul>
              <li>
                <Link to={searchUrl}>Search the docs</Link>
              </li>
              <li>
                <Link to="/docs/products/overview">
                  Browse all Aiven products
                </Link>
              </li>
              <li>
                <Link to="/docs/products/services">
                  Browse all Aiven services
                </Link>
              </li>
              <li>
                <a href={llmsTxtUrl}>
                  Open the llms.txt docs index for AI tools
                </a>
              </li>
            </ul>
          </div>
        </div>
      </main>
    </>
  );
}
