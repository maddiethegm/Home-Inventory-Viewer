// src/index.js
/**
 * Entry point for the React application.
 */

require('dotenv').config();

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import 'bootstrap/dist/css/bootstrap.rtl.min.css';
import { logger } from './services/logger';
import './index.css';
import './App.css';


/**
 * Creates a root for rendering the app and renders the main component.
 */
const root = ReactDOM.createRoot(document.getElementById('root'));

logger.info(`Home-Inventory Viewer starting on port ${process.env.REACT_APP_PORT || '3000'}`);

root.render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
);