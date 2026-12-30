import assert from 'node:assert/strict';
import { test } from 'node:test';
import { crearAgenda } from '../src/agenda.js';

const ahora = () => new Date('2027-03-01T12:00:00Z');

test('reserva y lista en orden', () => {
  const agenda = crearAgenda({ ahora });
  agenda.reservar('Ana', '2027-03-05T15:00:00Z');
  agenda.reservar('Beto', '2027-03-03T15:00:00Z');
  assert.deepEqual(agenda.listar().map((t) => t.cliente), ['Beto', 'Ana']);
});

test('rechaza un horario ocupado', () => {
  const agenda = crearAgenda({ ahora });
  agenda.reservar('Ana', '2027-03-05T15:00:00Z');
  assert.throws(() => agenda.reservar('Beto', '2027-03-05T12:00:00-03:00'), /reservado/);
});

test('rechaza un turno en el pasado', () => {
  const agenda = crearAgenda({ ahora });
  assert.throws(() => agenda.reservar('Ana', '2027-02-01T15:00:00Z'), /futuro/);
});
