import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/base.css'; // before App, so each page's own styles can build on these
import './styles/layout.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
