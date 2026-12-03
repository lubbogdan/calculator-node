import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { add, subtract, multiply, divide, calculate } from '../src/calculator.js';

// Модульні тести бізнес-логіки: без сервера і без HTTP.

describe('calculator', () => {
  it('додає два додатних числа', () => {
    assert.equal(add(2, 3), 5);
  });

  it('віднімання дає від\'ємний результат', () => {
    assert.equal(subtract(2, 5), -3);
  });

  it('множення на нуль дає нуль', () => {
    assert.equal(multiply(7, 0), 0);
  });

  it('ділення з дробовим результатом', () => {
    assert.equal(divide(1, 4), 0.25);
  });

  it('ділення на нуль кидає помилку', () => {
    assert.throws(() => divide(10, 0), /нуль/);
  });

  it('невідома операція кидає помилку', () => {
    assert.throws(() => calculate('power', 2, 3), /power/);
  });

  // Один тест на кожен рядок таблиці
  const cases = [
    { op: 'add', a: 2, b: 3, expected: 5 },
    { op: 'subtract', a: 10, b: 4, expected: 6 },
    { op: 'multiply', a: 3, b: -2, expected: -6 },
    { op: 'divide', a: 9, b: 3, expected: 3 },
  ];

  for (const { op, a, b, expected } of cases) {
    it(`calculate('${op}', ${a}, ${b}) = ${expected}`, () => {
      assert.equal(calculate(op, a, b), expected);
    });
  }
});
