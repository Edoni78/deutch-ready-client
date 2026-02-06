import React from 'react';
import Section from '../ui/Section';
import styles from './AudienceSection.module.css';
import { audienceCopy } from '../../constants/copy';

const AudienceSection: React.FC = () => {
  return (
    <Section id="audience" variant="default" ariaLabel={audienceCopy.title}>
      <div className={styles.wrapper}>
        <h2 className={styles.title}>{audienceCopy.title}</h2>
        <ul className={styles.list}>
          {audienceCopy.items.map((item) => (
            <li key={item} className={styles.item}>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
};

export default AudienceSection;

