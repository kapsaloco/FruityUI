import './styles';
import '../reference-background';
import './mount-release-examples';
import { initExampleMarkup } from '../example-markup';
import { initHttpWorkflow } from './http-workflow';
import { initFruity } from '../../src/index';

initExampleMarkup();
const disposeFruity = initFruity();
const disposeWorkflow = initHttpWorkflow();
if (import.meta.hot) import.meta.hot.dispose(() => { disposeFruity(); disposeWorkflow(); });
