// Main Entry Point
// This is where React renders the root component

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// React 18's new createRoot API
// This is the recommended way to render React apps
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* StrictMode helps identify potential problems in development */}
    <App />
  </React.StrictMode>
);

