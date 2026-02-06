import React from 'react';
import Section from '../ui/Section';
import Container from '../ui/Container';
import Button from '../ui/Button';
import styles from './HeroSection.module.css';
import { heroCopy } from '../../constants/copy';

interface HeroSectionProps {
  onPrimaryClick: () => void;
  onSecondaryClick?: () => void;
  isSubmitting?: boolean;
}

const HeroSection: React.FC<HeroSectionProps> = ({
  onPrimaryClick,
  onSecondaryClick,
  isSubmitting,
}) => {
  return (
    <Section id="hero" variant="muted" ariaLabel="DeutschReady call center interview training hero">
      <Container>
        <div className={styles.grid}>
          <div className={styles.copy}>
            <p className={styles.eyebrow}>{heroCopy.eyebrow}</p>
            <h1 className={styles.title}>{heroCopy.headline}</h1>
            <p className={styles.subtitle}>{heroCopy.subheadline}</p>
            <div className={styles.actions}>
              <Button onClick={onPrimaryClick} disabled={isSubmitting}>
                {isSubmitting ? 'Preparing...' : heroCopy.primaryCtaLabel}
              </Button>
              <Button
                variant="ghost"
                onClick={onSecondaryClick}
                aria-label="Scroll to how DeutschReady works"
              >
                {heroCopy.secondaryCtaLabel}
              </Button>
            </div>
          </div>

          <div className={styles.visual} aria-hidden="true">
            <div className={styles.panel}>
              <div className={styles.pulse} />
              <div className={styles.lines}>
                <div className={styles.line} />
                <div className={`${styles.line} ${styles.short}`} />
                <div className={styles.line} />
                <div className={`${styles.line} ${styles.short}`} />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default HeroSection;

