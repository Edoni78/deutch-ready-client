import React from 'react';
import styles from './Container.module.css';

export interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

const Container: React.FC<ContainerProps> = ({ children, className }) => {
  const rootClassName = className ? `${styles.container} ${className}` : styles.container;

  return <div className={rootClassName}>{children}</div>;
};

export default Container;

