import { StrictMode } from 'react';
import * as ReactDOM from 'react-dom/client';
import App from './app/app';

const container = document.getElementById('root');
if (!container) throw new Error('index.html has no element with the id "root"');

ReactDOM.createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
