import './tasks/short_circuit';
import { withShortCircuitHooks } from './test/hooks';
import { extendConfig } from 'hardhat/config';

extendConfig((config) => {
  config.mocha.rootHooks = withShortCircuitHooks(config.mocha.rootHooks);
});
