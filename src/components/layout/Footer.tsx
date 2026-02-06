import React from 'react';
import Container from '../ui/Container';
import styles from './Footer.module.css';
import { env } from '../../config/env';

const Footer: React.FC = () => {
  const appName = env.APP_NAME || 'DeutschReady';

  return (
    <footer className={styles.footer}>
      <Container className={styles.inner}>
        <div className={styles.left}>
          <span className={styles.brand}>{appName}</span>
          <span className={styles.meta}>© {new Date().getFullYear()}</span>
        </div>
        <div className={styles.right}>
          <span className={styles.tagline}>Professional German call center interview training.</span>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;

