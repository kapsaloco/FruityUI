import '../../src/styles/fruity/v1.1/index.css';
import './fruity-preview.css';
import { initFruity, bindFruityCopy } from '../../src/styles/fruity/v1.1/components';
import { FRUITY_UI_LABEL } from '../../src/styles/fruity/v1.1/version';
import { initWorkflow } from '../workflow';

const dispose = initWorkflow(FRUITY_UI_LABEL, initFruity, bindFruityCopy);
if (import.meta.hot) import.meta.hot.dispose(dispose);
