import '../../src/styles/fruity/v1.1.3/index.css';
import '../v1.1/fruity-preview.css';
import { initFruity, bindFruityCopy } from '../../src/styles/fruity/v1.1.3/components';
import { initWorkflow } from '../workflow';

const dispose = initWorkflow('v1.2.0', initFruity, bindFruityCopy);
if (import.meta.hot) import.meta.hot.dispose(dispose);
