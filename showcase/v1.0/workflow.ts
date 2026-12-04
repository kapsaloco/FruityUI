import '../../src/styles/fruity/index.css';
import './fruity-preview.css';
import { initFruity, bindFruityCopy } from '../../src/styles/fruity/components';
import { FRUITY_UI_LABEL } from '../../src/styles/fruity/version';
import { initWorkflow } from '../workflow';

const dispose = initWorkflow(FRUITY_UI_LABEL, initFruity, bindFruityCopy);
if (import.meta.hot) import.meta.hot.dispose(dispose);
