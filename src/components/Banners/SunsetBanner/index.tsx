import React from 'react';
import {Icon} from '@iconify/react';
import {warningSign} from '@aivenio/aquarium/icons/index';
import styles from './styles.module.css';

type Props = {
  /** Full product name with trademark symbol, used on first mention. */
  productName?: string;
  /** Replaces the default "{productName} is being sunset" heading. */
  title?: string;
  /** Replaces the default sunset message. */
  children?: React.ReactNode;
};

export default function SunsetBanner({
  productName,
  title,
  children,
}: Props): JSX.Element {
  return (
    <div className={styles.banner} role="note">
      <Icon icon={warningSign} className={styles.icon} aria-hidden={true} />
      <div>
        <p className={styles.title}>
          {title ?? `${productName} is being sunset`}
        </p>
        {children ? (
          <div className={styles.text}>{children}</div>
        ) : (
          <p className={styles.text}>
            New service creation is no longer available. Existing services
            remain available during the sunset period.
          </p>
        )}
      </div>
    </div>
  );
}
