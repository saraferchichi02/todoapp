// index.js (or main.jsx for Vite/Create React App)
import React from 'react';
import ReactDOM from 'react-dom/client'; // or ReactDOM from 'react-dom' for older CRA
import { Provider } from 'react-redux';
import store from './store'; // path to your store file
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <Provider store={store}>
    <App />
  </Provider>
);
