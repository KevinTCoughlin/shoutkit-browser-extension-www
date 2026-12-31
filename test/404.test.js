const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { test } = require('node:test');
const { runInNewContext } = require('node:vm');

const html = readFileSync('404.html', 'utf8');
const project = '/shoutkit-browser-extension-www/';

for (const [hostname, expected] of [
    ['localhost', '/'],
    ['localhost.', '/'],
    ['preview.localhost', '/'],
    ['127.0.0.1', '/'],
    ['127.0.0.2', '/'],
    ['0.0.0.0', '/'],
    ['[::1]', '/'],
    ['[::]', '/'],
    ['kevintcoughlin.com', project],
]) {
    test(`404 home link under the project path on ${hostname}`, () => {
        const link = { href: html.match(/<a href="([^"]+)">Back to ShoutKit/)[1] };
        runInNewContext(html.split('<script>')[1].split('</script>')[0], {
            location: { hostname, pathname: project + 'missing' },
            document: { querySelector: () => link },
        });
        assert.equal(link.href, expected);
    });
}
