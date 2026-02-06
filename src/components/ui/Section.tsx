import React from 'react';
import Container from './Container';
import styles from './Section.module.css';

export type SectionVariant = 'default' | 'alt' | 'muted';

export interface SectionProps {
  id?: string;
  children: React.ReactNode;
  variant?: SectionVariant;
  className?: string;
  ariaLabel?: string;
}

const Section: React.FC<SectionProps> = ({
  id,
  children,
  variant = 'default',
  className,
  ariaLabel,
}) => {
  const variantClass =
    variant === 'alt' ? styles.alt : variant === 'muted' ? styles.muted : styles.default;

  const sectionClassName = [styles.section, variantClass, className]
    .filter(Boolean)
    .join(' ');

  return (
    <section id={id} className={sectionClassName} aria-label={ariaLabel}>
      <Container>{children}</Container>
    </section>
  );
};

export default Section;

