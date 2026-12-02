import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import {installReactTranslateDomPatch} from './lib/translation.ts';

installReactTranslateDomPatch();

createRoot(document.getElementById('root')!).render(<App />);
