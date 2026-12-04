import './style.css';
import { resources } from './data/resources';
import { summarizeResources } from './utils/summarize-resources';
import { renderCatalog } from './render-catalog';

const app = document.querySelector<HTMLElement>('#app');
if (app === null) {
  throw new Error('Основний контейнер #app відсутній');
}

renderCatalog(app, resources, summarizeResources(resources));