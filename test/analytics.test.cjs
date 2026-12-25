// Run with node --test test/analytics.test.cjs after a production build.
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { test } = require('node:test');

for (const file of ['index.html', '404.html']) {
  test(`${file} contains no analytics scripts`, () => {
    const html = readFileSync(`public/${file}`, 'utf8');
    assert.doesNotMatch(
      html,
      /cloudflareinsights\.com|data-cf-beacon|GoogleAnalyticsObject|google-analytics\.com|googletagmanager\.com/i,
    );
  });
}
