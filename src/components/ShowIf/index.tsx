import React, {type ReactNode} from 'react';

type ShowIfProps = {
  when: boolean;
  children: ReactNode;
};

/**
 * Renders its children only when `when` is true. Use it in includes to show
 * content that applies to some of the pages that import the include, for
 * example `<ShowIf when={props.service === 'opensearch'}>`.
 *
 * Don't put headings inside: the table of contents lists them even when
 * the content is hidden.
 */
export default function ShowIf({when, children}: ShowIfProps): ReactNode {
  return when ? <>{children}</> : null;
}
