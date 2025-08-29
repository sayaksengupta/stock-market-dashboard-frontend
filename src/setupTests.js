import { expect, afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';
import * as matchers from '@testing-library/jest-dom/matchers';
import {ResizeObserver} from '@juggle/resize-observer';

// Polyfill ResizeObserver for jsdom
global.ResizeObserver = ResizeObserver;

expect.extend(matchers);

afterEach(() => {
  cleanup();
});