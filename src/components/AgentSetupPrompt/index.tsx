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

export default function AgentSetupPrompt(): JSX.Element {
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout>>();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeTab = TABS[activeIndex];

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
                onKeyDown={onTabKeyDown}>
                {tab.label}
              </button>
            );
          })}
        </div>
        <button type="button" className={styles.copyButton} onClick={onCopy}>
          {copied ? 'Copied' : activeTab.copyLabel}
        </button>
      </div>
      <div
        role="tabpanel"
        id={`agent-setup-panel-${activeTab.id}`}
        aria-labelledby={`agent-setup-tab-${activeTab.id}`}
        className={styles.panel}>
        <p className={styles.intro}>{activeTab.intro}</p>
        <p className={styles.code}>{activeTab.code}</p>
        {activeTab.footer && <p className={styles.footer}>{activeTab.footer}</p>}
      </div>
      <span className={styles.srOnly} aria-live="polite">
        {copied ? 'Copied to clipboard' : ''}
      </span>
    </section>
  );
}
