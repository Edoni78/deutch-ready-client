import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/global.css';
import Root from './main';

const container = document.getElementById('root');

if (container) {
  const root = ReactDOM.createRoot(container);
  root.render(
    <React.StrictMode>
      <Root />
    </React.StrictMode>
  );
}

