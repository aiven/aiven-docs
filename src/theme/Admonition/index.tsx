import React from 'react';
import Admonition from '@theme-original/Admonition';
import type AdmonitionType from '@theme/Admonition';
import type {WrapperProps} from '@docusaurus/types';

type Props = WrapperProps<typeof AdmonitionType>;

// Capitalized default titles. A title written by the author, for example
// :::note[Before you start], takes precedence.
const defaultTitles: Record<string, string> = {
  note: 'Note',
  tip: 'Tip',
  info: 'Info',
  warning: 'Warning',
  danger: 'Danger',
  important: 'Important',
  caution: 'Caution',
};

export default function AdmonitionWrapper(props: Props): React.JSX.Element {
  return (
    <Admonition
      {...props}
      title={props.title ?? defaultTitles[props.type as string]}
    />
  );
}
