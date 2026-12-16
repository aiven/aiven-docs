import {KeyboardEvent, ReactNode, useEffect, useRef, useState} from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

const PROMPT_URL = 'https://aiven.io/prompts/agent-setup.md';
const COPIED_RESET_MS = 2000;

type SetupTab = {
  id: string;
  label: string;
  copyLabel: string;
  copyText: string;
  intro: ReactNode;
  code: ReactNode;
  footer?: ReactNode;
};

const TABS: SetupTab[] = [
  {
    id: 'agent-prompt',
    label: 'Agent prompt',
    copyLabel: 'Copy prompt',
    copyText: `Set up Aiven. Fetch ${PROMPT_URL} and follow the instructions.`,
    intro: 'Copy this prompt and paste it into your AI coding agent.',
    code: (
      <>
        Set up Aiven. Fetch{' '}
        <a href={PROMPT_URL} className={styles.codeLink}>
          {PROMPT_URL}
        </a>{' '}
        and follow the instructions.
      </>
    ),
  },
  {
    id: 'cli',
    label: 'CLI',
    copyLabel: 'Copy command',
    copyText: 'brew install aiven-client',
    intro: 'Install the Aiven CLI with Homebrew.',
    code: 'brew install aiven-client',
    footer: (
      <>
        For other installation methods and authentication, see{' '}
        <Link to="/docs/tools/cli">Aiven CLI</Link>.
      </>
    ),
  },
];

const COPIED_LABEL = 'Copied';
const COPY_LABELS = [...TABS.map((tab) => tab.copyLabel), COPIED_LABEL];

export default function AgentSetupPrompt(): JSX.Element {
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout>>();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeTab = TABS[activeIndex];
  const currentCopyLabel = copied ? COPIED_LABEL : activeTab.copyLabel;

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  const selectTab = (index: number, focus = false) => {
    setActiveIndex(index);
    setCopied(false);
    clearTimeout(resetTimer.current);
    if (focus) {
      tabRefs.current[index]?.focus();
    }
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const last = TABS.length - 1;
    const next: Record<string, number> = {
      ArrowRight: activeIndex === last ? 0 : activeIndex + 1,
      ArrowLeft: activeIndex === 0 ? last : activeIndex - 1,
      Home: 0,
      End: last,
    };
    if (event.key in next) {
      event.preventDefault();
      selectTab(next[event.key], true);
    }
  };

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeTab.copyText);
      setCopied(true);
      clearTimeout(resetTimer.current);
      resetTimer.current = setTimeout(() => setCopied(false), COPIED_RESET_MS);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className={styles.box} aria-labelledby="agent-setup-title">
      <h2 id="agent-setup-title" className={styles.title}>
        Set up Aiven for your AI agent
      </h2>
      <div className={styles.toolbar}>
        <div
          className={styles.tabList}
          role="tablist"
          aria-labelledby="agent-setup-title">
          {TABS.map((tab, index) => {
            const selected = index === activeIndex;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`agent-setup-tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`agent-setup-panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                className={selected ? `${styles.tab} ${styles.tabActive}` : styles.tab}
                onClick={() => selectTab(index)}
                onKeyDown={onTabKeyDown}
                data-label={tab.label}>
                {tab.label}
              </button>
            );
          })}
        </div>
        <button type="button" className={styles.copyButton} onClick={onCopy}>
          {/* Render every label in one grid cell so the button keeps the width of the longest one. */}
          {COPY_LABELS.map((label) => (
            <span
              key={label}
              className={styles.stacked}
              aria-hidden={label !== currentCopyLabel}
              data-visible={label === currentCopyLabel}>
              {label}
            </span>
          ))}
        </button>
      </div>
      {/* Render every panel in one grid cell so the box keeps the height of the tallest one. */}
      <div className={styles.panels}>
        {TABS.map((tab, index) => (
          <div
            key={tab.id}
            role="tabpanel"
            id={`agent-setup-panel-${tab.id}`}
            aria-labelledby={`agent-setup-tab-${tab.id}`}
            className={`${styles.panel} ${styles.stacked}`}
            data-visible={index === activeIndex}>
            <p className={styles.intro}>{tab.intro}</p>
            <p className={styles.code}>{tab.code}</p>
            {tab.footer && <p className={styles.footer}>{tab.footer}</p>}
          </div>
        ))}
      </div>
      <span className={styles.srOnly} aria-live="polite">
        {copied ? 'Copied to clipboard' : ''}
      </span>
    </section>
  );
}
