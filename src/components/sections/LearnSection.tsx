import React from 'react';
import Section from '../ui/Section';
import styles from './LearnSection.module.css';
import { learnCopy } from '../../constants/copy';

const LearnSection: React.FC = () => {
  return (
    <Section id="learn" variant="alt" ariaLabel={learnCopy.title}>
      <div className={styles.wrapper}>
        <h2 className={styles.title}>{learnCopy.title}</h2>
        <div className={styles.grid}>
          {learnCopy.items.map((item) => (
            <div key={item} className={styles.pill}>
              {item}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default LearnSection;

