import React from 'react';
import Section from '../ui/Section';
import styles from './NotForSection.module.css';
import { notForCopy } from '../../constants/copy';

const NotForSection: React.FC = () => {
  return (
    <Section id="not-for" variant="alt" ariaLabel={notForCopy.title}>
      <div className={styles.wrapper}>
        <h2 className={styles.title}>{notForCopy.title}</h2>
        <ul className={styles.list}>
          {notForCopy.items.map((item) => (
            <li key={item} className={styles.item}>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
};

export default NotForSection;

