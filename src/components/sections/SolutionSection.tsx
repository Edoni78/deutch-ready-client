import React from 'react';
import Section from '../ui/Section';
import styles from './SolutionSection.module.css';
import { solutionCopy } from '../../constants/copy';

const SolutionSection: React.FC = () => {
  return (
    <Section id="solution" variant="alt" ariaLabel={solutionCopy.title}>
      <div className={styles.wrapper}>
        <h2 className={styles.title}>{solutionCopy.title}</h2>
        <div className={styles.grid}>
          {solutionCopy.bullets.map((bullet) => (
            <div key={bullet} className={styles.card}>
              <p className={styles.text}>{bullet}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default SolutionSection;

