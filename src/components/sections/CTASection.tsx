import React from 'react';
import Section from '../ui/Section';
import Button from '../ui/Button';
import styles from './CTASection.module.css';
import { finalCtaCopy } from '../../constants/copy';

interface CTASectionProps {
  onPrimaryClick: () => void;
  isSubmitting?: boolean;
  status?: 'idle' | 'submitting' | 'success' | 'error';
  error?: string | null;
}

const CTASection: React.FC<CTASectionProps> = ({
  onPrimaryClick,
  isSubmitting,
  status = 'idle',
  error,
}) => {
  const showSuccess = status === 'success';
  const showError = status === 'error' && error;

  return (
    <Section id="cta" variant="default" ariaLabel="Final DeutschReady call to action">
      <div className={styles.wrapper}>
        <h2 className={styles.title}>{finalCtaCopy.headline}</h2>
        <p className={styles.note}>{finalCtaCopy.note}</p>
        <div className={styles.actions}>
          <Button onClick={onPrimaryClick} disabled={isSubmitting}>
            {isSubmitting ? 'Preparing...' : finalCtaCopy.primaryCtaLabel}
          </Button>
        </div>
        {showSuccess && <p className={styles.success}>You are in. We will contact you soon.</p>}
        {showError && <p className={styles.error}>{error}</p>}
      </div>
    </Section>
  );
};

export default CTASection;

