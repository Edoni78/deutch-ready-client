import React from 'react';
import Section from '../ui/Section';
import styles from './HowItWorksSection.module.css';
import { howItWorksCopy } from '../../constants/copy';

const HowItWorksSection: React.FC = () => {
  return (
    <Section
      id="how-it-works"
      variant="default"
      ariaLabel="How the DeutschReady training system works"
    >
      <div className={styles.wrapper}>
        <h2 className={styles.title}>{howItWorksCopy.title}</h2>
        <div className={styles.steps}>
          {howItWorksCopy.steps.map((step, index) => (
            <div key={step} className={styles.step}>
              <div className={styles.number}>{index + 1}</div>
              <div className={styles.text}>{step}</div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default HowItWorksSection;

