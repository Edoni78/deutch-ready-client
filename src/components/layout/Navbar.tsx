import React from 'react';
import Container from '../ui/Container';
import Button from '../ui/Button';
import styles from './Navbar.module.css';
import { env } from '../../config/env';

interface NavbarProps {
  onPrimaryCTAClick?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onPrimaryCTAClick }) => {
  const appName = env.APP_NAME || 'DeutschReady';

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (!element) return;
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className={styles.navbar}>
      <Container className={styles.inner}>
        <button
          type="button"
          className={styles.brand}
          onClick={() => handleScrollTo('hero')}
          aria-label={`${appName} – back to top`}
        >
          <span className={styles.brandMark} />
          <span className={styles.brandText}>{appName}</span>
        </button>

        <nav className={styles.nav}>
          <button
            type="button"
            className={styles.link}
            onClick={() => handleScrollTo('how-it-works')}
          >
            How it works
          </button>
          <button
            type="button"
            className={styles.link}
            onClick={() => handleScrollTo('audience')}
          >
            Who it is for
          </button>
          <button
            type="button"
            className={styles.link}
            onClick={() => handleScrollTo('not-for')}
          >
            What it is not
          </button>
        </nav>

        <div className={styles.actions}>
          <Button variant="secondary" onClick={onPrimaryCTAClick}>
            Start training
          </Button>
        </div>
      </Container>
    </header>
  );
};

export default Navbar;

