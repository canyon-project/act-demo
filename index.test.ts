import { expect, test } from '@rstest/core';
import { sayHi } from './index';

test('should sayHi correctly', () => {
    expect(sayHi()).toBe('hi');
});
