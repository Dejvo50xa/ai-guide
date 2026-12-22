import './styles.css';
import App from './App.jsx';
import { mount } from './i18n.jsx';
import { movedTo } from './routes.mjs';

const { lang, dataset } = document.documentElement;
const target = dataset.page === 'home' && movedTo(location.hash, lang);
if (target) location.replace(target);
else mount(App);
