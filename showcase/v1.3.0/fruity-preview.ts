import './styles';
import './mount-release-examples';
import '../reference';
import '../v1.2.0/fruity-preview';
import '../v1.1/new-examples';
import { initHttpWorkflow } from './http-workflow';

const dispose = initHttpWorkflow();
if (import.meta.hot) import.meta.hot.dispose(dispose);
