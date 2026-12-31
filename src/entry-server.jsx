import { renderToStaticMarkup } from 'react-dom/server';
import App from './App.jsx';

/** One page as plain HTML, for scripts/prerender.mjs. Never sent to a browser. */
export const render = () => renderToStaticMarkup(<App />);
