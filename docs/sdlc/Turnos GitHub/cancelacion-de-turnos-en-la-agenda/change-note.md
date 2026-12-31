---
repo: nigavazquez/sdlc-demo-turnos
repro: 'node -e "import(''./src/agenda.js'').then(m=>process.exit(typeof m.crearAgenda().cancelar===''function''?0:1))"'
---

# Mejora: un turno reservado se puede cancelar

## Qué pasa

La agenda permite reservar y listar, pero no cancelar: un horario reservado queda ocupado para siempre. Debería poder cancelarse un turno y liberar su horario.

## Cómo lo sé

`crearAgenda()` en `src/agenda.js` sólo devuelve `reservar` y `listar`. El comando de `repro` sale con código 1.

## Qué cambio

Agrego `cancelar(id)` en `src/agenda.js`: saca el turno de la lista y lo devuelve; si el id no existe, lanza un error. No toco la CLI (`bin/turnos.js`). Descarté marcar el turno como cancelado porque hoy no hay historial ni estados que lo usen.

## Cómo se verifica

`npm test`, con casos nuevos en `test/agenda.test.js`: cancelar saca el turno de `listar()`, el horario se puede volver a reservar y un id inexistente lanza error.
