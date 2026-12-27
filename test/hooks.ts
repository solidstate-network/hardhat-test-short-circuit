import mochaHooks, { withShortCircuitHooks } from '../src/test/hooks';
import assert from 'assert';

describe('root hooks', () => {
  it('preserves existing hooks and appends short-circuit hooks in order', () => {
    const beforeAll = () => {};
    const beforeEach = [() => {}, () => {}];
    const afterEach = () => {};
    const existing = { beforeAll, beforeEach, afterEach };

    const hooks = withShortCircuitHooks(existing);

    assert.deepStrictEqual(hooks.beforeAll, [beforeAll, mochaHooks.beforeAll]);
    assert.deepStrictEqual(hooks.beforeEach, [
      ...beforeEach,
      mochaHooks.beforeEach,
    ]);
    assert.strictEqual(hooks.afterEach, afterEach);
    assert.strictEqual(hooks.afterAll, mochaHooks.afterAll);
    assert.strictEqual(existing.beforeAll, beforeAll);
    assert.strictEqual(existing.beforeEach.length, 2);
  });
});
