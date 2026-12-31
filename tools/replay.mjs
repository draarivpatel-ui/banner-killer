// The browser for the tests. Get it once with: npx playwright-core install chromium
import { chromium } from 'playwright-core';
export const launch = (o = {}) => chromium.launch({ headless: true, args: ['--mute-audio'], ...o });
