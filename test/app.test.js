import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { app } from '../src/app.js';

// Тести API: supertest надсилає HTTP-запити прямо в застосунок,
// без запуску сервера на реальному порту.

describe('GET /api/calc', () => {
  it('повертає 200 і суму', async () => {
    const res = await request(app).get('/api/calc').query({ op: 'add', a: 2, b: 3 });
    assert.equal(res.status, 200);
    assert.deepEqual(res.body, { op: 'add', a: 2, b: 3, result: 5 });
  });

  it('ділення на нуль повертає 400 і текст помилки', async () => {
    const res = await request(app).get('/api/calc').query({ op: 'divide', a: 1, b: 0 });
    assert.equal(res.status, 400);
    assert.match(res.body.error, /нуль/);
  });

  it('невідома операція повертає 400', async () => {
    
    const res = await request(app).get('/api/calc').query({ op: 'power', a: 2, b: 3 });
    assert.equal(res.status, 400); 
  });

  it('відсутній параметр повертає 400', async () => {
    const res = await request(app).get('/api/calc').query({ op: 'add', a: 2 });
    assert.equal(res.status, 400);
  });

  it('нечислове значення повертає 400', async () => {
    const res = await request(app).get('/api/calc').query({ op: 'add', a: 'abc', b: 3 });
    assert.equal(res.status, 400);
  });
});

describe('інші маршрути', () => {
  it('GET /api/health повертає UP', async () => {
    const res = await request(app).get('/api/health');
    assert.equal(res.status, 200);
    assert.equal(res.body.status, 'UP');
  });

  it('GET / віддає HTML-сторінку', async () => {
    const res = await request(app).get('/');
    assert.equal(res.status, 200);
    assert.match(res.headers['content-type'], /text\/html/);
  });
});
