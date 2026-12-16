const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const app = require('../src');
const menu = require('../src/services/crepesService');

test('Жизненный цикл позиции и фильтры на временной копии меню', async t => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bilig-'));
    const file = path.join(dir, 'crepes.json');
    fs.copyFileSync(path.join(__dirname, '../src/data/crepes.json'), file);
    menu.init(file);
    const original = menu.findAll();
    const server = app.listen(0, '127.0.0.1');
    t.after(() => {
        server.close();
        fs.rmSync(dir, {recursive: true, force: true});
    });
    await require('node:events').once(server, 'listening');
    const base = 'http://127.0.0.1:' + server.address().port;
    async function request(method, url, status, data) {
        const res = await fetch(base + url, {
            method, headers: {'Content-Type': 'application/json'},
            body: typeof data === 'string' ? data : JSON.stringify(data)
        });
        assert.equal(res.status, status, method + ' ' + url);
        if (status === 204) return assert.equal(await res.text(), '');
        return res.json();
    }
    const crepe = {code: 'ТК-ТЕСТ', title: 'Креп с айвой', category: 'Сезон', crepePrice: 350};
    assert.deepEqual(await request('GET', '/crepes', 200), original);
    const added = await request('POST', '/crepes', 201, crepe);
    const url = '/crepes/' + added.id;
    assert.deepEqual(await request('GET', url, 200), added);
    assert.deepEqual(await request('GET', '/crepes?title=АЙВ&category=сезон', 200), [added]);
    assert.deepEqual(await request('GET', '/crepes?title=айв&category=напитки', 200), []);
    const changed = await request('PATCH', url, 200, {id: 0, crepePrice: 360});
    assert.deepEqual(changed, {...added, crepePrice: 360});
    assert.deepEqual(JSON.parse(fs.readFileSync(file, 'utf8')).at(-1), changed);
    for (const bad of [{title: null}, {category: 5}, {crepePrice: 0}, {ingredients: [null]}, '{']) {
        await request('PATCH', url, 400, bad);
    }
    await request('POST', '/crepes', 400, {});
    await request('GET', '/crepes?title=x&title=y', 400);
    await request('GET', '/crepes/abc', 400);
    await request('DELETE', url, 204);
    for (const method of ['GET', 'PATCH', 'DELETE']) await request(method, url, 404);
    assert.deepEqual(menu.findAll(), original);
});

test('Express отдаёт сборку Vite без исходных модулей', async t => {
    const server = app.listen(0, '127.0.0.1');
    t.after(() => server.close());
    await require('node:events').once(server, 'listening');
    const base = 'http://127.0.0.1:' + server.address().port;
    const html = await (await fetch(base)).text();
    const scripts = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)];
    assert.equal(scripts.length, 1);
    const src = scripts[0][1];
    assert.match(src, /^\/assets\/index-.*\.js$/);
    const bundle = await fetch(base + src);
    assert.equal(bundle.status, 200);
    assert.doesNotMatch(await bundle.text(), /sourceMappingURL/);
    for (const url of ['/main.js', '/modules/crepeApi.js', '/src/index.js', src + '.map']) {
        assert.equal((await fetch(base + url)).status, 404);
    }
});
