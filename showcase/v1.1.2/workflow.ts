import '../../src/styles/fruity/v1.1.2/index.css';
import '../v1.1/fruity-preview.css';
import { initFruity, bindFruityCopy } from '../../src/styles/fruity/v1.1.2/components';
import { FRUITY_UI_LABEL } from '../../src/styles/fruity/v1.1.2/version';
import { initWorkflow } from '../workflow';

const dispose = initWorkflow(FRUITY_UI_LABEL, initFruity, bindFruityCopy);
if (import.meta.hot) import.meta.hot.dispose(dispose);
