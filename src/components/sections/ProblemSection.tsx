import React from 'react';
import Section from '../ui/Section';
import styles from './ProblemSection.module.css';
import { problemCopy } from '../../constants/copy';

const ProblemSection: React.FC = () => {
  return (
    <Section id="problem" variant="default" ariaLabel={problemCopy.title}>
      <div className={styles.wrapper}>
        <h2 className={styles.title}>{problemCopy.title}</h2>
        <ul className={styles.list}>
          {problemCopy.points.map((point) => (
            <li key={point} className={styles.item}>
              {point}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
};

export default ProblemSection;

