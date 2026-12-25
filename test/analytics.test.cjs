// Run with node --test test/analytics.test.cjs after a production build.
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { test } = require('node:test');

for (const file of ['index.html', '404.html']) {
  test(`${file} has one Cloudflare script outside React Helmet`, () => {
    const html = readFileSync(`public/${file}`, 'utf8');
    const scripts = html.match(/<script\b[^>]*>/gi) || [];
    const beacons = scripts.filter(tag =>
      tag.includes('static.cloudflareinsights.com/beacon.min.js'),
    );
    assert.equal(beacons.length, 1);
    assert.match(beacons[0], /data-cf-beacon=/);
    assert.doesNotMatch(beacons[0], /data-react-helmet/);
    assert.doesNotMatch(
      html,
      /GoogleAnalyticsObject|google-analytics\.com\/analytics\.js/,
    );
  });
}
