#!/usr/bin/env node
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { crearAgenda } from '../src/agenda.js';

const archivo = process.env.TURNOS_FILE ?? 'turnos.json';
const turnos = existsSync(archivo) ? JSON.parse(readFileSync(archivo, 'utf8')) : [];
const agenda = crearAgenda({ turnos });
const [comando, ...args] = process.argv.slice(2);

try {
  if (comando === 'reservar') {
    const turno = agenda.reservar(args[0], args[1]);
    writeFileSync(archivo, JSON.stringify(agenda.listar(), null, 2));
    console.log(`Turno ${turno.id} reservado para ${turno.cliente}`);
  } else if (comando === 'listar') {
    for (const t of agenda.listar()) console.log(`${t.id}\t${t.inicio}\t${t.cliente}`);
  } else {
    console.log('Uso: turnos reservar <cliente> <fecha ISO> | turnos listar');
    process.exitCode = 1;
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
