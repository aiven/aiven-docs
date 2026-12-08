import {useEffect, useRef, useState} from 'react';
import styles from './styles.module.css';

const PROMPT_URL = 'https://aiven.io/prompts/agent-setup.md';
const PROMPT_TEXT = `Set up Aiven. Fetch ${PROMPT_URL} and follow it.`;
const COPIED_RESET_MS = 2000;

export default function AgentSetupPrompt(): JSX.Element {
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROMPT_TEXT);
      setCopied(true);
      clearTimeout(resetTimer.current);
      resetTimer.current = setTimeout(() => setCopied(false), COPIED_RESET_MS);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className={styles.box} aria-labelledby="agent-setup-prompt-title">
      <div className={styles.header}>
        <span id="agent-setup-prompt-title" className={styles.title}>
          Set up your AI agent
        </span>
        <button type="button" className={styles.copyButton} onClick={onCopy}>
          {copied ? 'Copied' : 'Copy prompt'}
        </button>
      </div>
      <p className={styles.prompt}>
        Set up Aiven. Fetch{' '}
        <a href={PROMPT_URL} className={styles.promptLink}>
          {PROMPT_URL}
        </a>{' '}
        and follow it.
      </p>
      <span className={styles.srOnly} aria-live="polite">
        {copied ? 'Prompt copied to clipboard' : ''}
      </span>
    </section>
  );
}
