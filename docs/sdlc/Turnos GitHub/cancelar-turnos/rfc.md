---
architecture_mode: reuse
codebase_status: existing
existing_repo: https://github.com/nigavazquez/sdlc-demo-turnos
---

# RFC: Cancelación de turnos con baja lógica

**Autores:** Nicolas Vazquez
**Fecha:** 2026-12-31
**Estado:** draft
**PRD origen:** docs/sdlc/Turnos GitHub/cancelar-turnos/prd.md

## Context

El PRD pide que quien atiende la agenda cancele turnos desde la línea de comandos hasta 24 horas antes, que el horario quede libre y que el número no se vuelva a usar.

Hoy el número nuevo es el más alto de la lista más uno. Si la cancelación borrara el turno, al cancelar el último se repetiría su número. Además, la CLI guarda en `turnos.json` lo que devuelve `listar()`.

## Architecture context

El cambio extiende la agenda y la CLI que ya existen, en un solo repo.
El detalle está en las cuatro subsecciones.

### Architecture mode

`reuse`: se extienden la agenda en memoria y la CLI existentes. No hay componentes ni dependencias nuevas.

### Existing components reused

- `crearAgenda` en `src/agenda.js`, con el reloj `ahora` inyectable.
- CLI `bin/turnos.js` y el archivo `turnos.json` (ruta configurable con `TURNOS_FILE`).
- Tests con `node --test` en `test/`.

### Codebase context

Módulos ES, Node 20 o superior, sin dependencias. Errores como `Error` con mensaje en español; la CLI los imprime y termina con código 1.

### Integration points

- `crearAgenda({ turnos, ahora })`: recibe los turnos guardados, incluidos los cancelados.
- `turnos.json`: sigue siendo un arreglo; se agrega un campo opcional.

## Goals

- Cancelar con 24 horas o más de anticipación; rechazar el resto sin modificar datos.
- No repetir números, tampoco entre ejecuciones.
- Leer los `turnos.json` actuales sin migración.

## Non-goals

- Cobros, avisos, historial visible, deshacer y reprogramar.
- Usuarios o permisos.
- Coordinar dos ejecuciones simultáneas de la CLI (hoy tampoco se hace).

## Design

Un turno cancelado queda en la lista marcado como cancelado (baja lógica).
Así el número sigue ocupado y el horario queda libre.
La CLI guarda todos los turnos y muestra sólo los vigentes.

### Architecture overview

```mermaid
flowchart TB
  CLI["bin/turnos.js"] --> Agenda["src/agenda.js"]
  CLI --> Archivo["turnos.json"]
```

### Data model

```json
{ "id": 2, "cliente": "Ana", "inicio": "2027-03-05T18:00:00.000Z", "cancelado": true }
```

`cancelado` es opcional; si falta, el turno está vigente.

### API / Contracts

| Función | Comportamiento |
|---|---|
| `cancelar(id)` | Marca el turno y lo devuelve |
| `listar()` | Sólo vigentes, ordenados por inicio |
| `exportar()` (nueva) | Todos, incluidos los cancelados; es lo que se guarda |
| `reservar()` | El horario ocupado mira sólo vigentes; el número nuevo mira todos |

`cancelar(id)` valida en este orden:

1. No existe un turno vigente con ese id: `No existe un turno con ese número`.
2. `inicio <= ahora`: `No se puede cancelar un turno pasado`.
3. `inicio - ahora < 24 h`: `Se puede cancelar hasta 24 horas antes`.

Con exactamente 24 horas se acepta. Se comparan instantes, así que la zona horaria no influye.

CLI: `turnos cancelar` seguido del número. Acepta sólo dígitos. Si sale bien imprime el número, el cliente y el inicio del turno cancelado. `reservar` y `cancelar` guardan `exportar()`.

### Security

Sin cambios: app local, sin autenticación. El nombre del cliente de un turno cancelado queda guardado en `turnos.json`.

### Performance

Sin requisitos nuevos; la búsqueda es lineal sobre una lista local.

## Alternatives considered

1. **Borrar el turno y guardar el último número en `turnos.json`**: descartada porque cambia el formato de arreglo a objeto y obliga a migrar.
2. **Borrar el turno y guardar el último número en otro archivo**: descartada porque los dos archivos pueden desincronizarse o perderse uno, y el número se repetiría.

## Risks

| Riesgo | Tipo | Probabilidad | Impacto | Mitigación |
|---|---|---|---|---|
| Guardar `listar()` en vez de `exportar()` pierde los cancelados y repite números | data | M | M | Test de la CLI: cancelar el último y reservar en otra ejecución |
| El código anterior lee los cancelados como vigentes | data | L | M | Paso de limpieza en el rollback |
| Error en el borde de las 24 horas | data | M | L | Tests con reloj fijo: 24 h exactas y 1 ms menos |

## Rollout

- Fase única (100%): es una app local. Antes del merge pasa `npm test` y se prueba la CLI con un `turnos.json` creado con la versión actual. El README suma el comando.

## Rollback

1. Revertir en `main` el commit del merge con `git revert` (con `-m 1` si fue un merge commit).
2. Antes de usar la versión anterior, respaldar `turnos.json` y sacar los cancelados:

```bash
cp turnos.json turnos.json.bak
node -e "const f='turnos.json',fs=require('fs');fs.writeFileSync(f,JSON.stringify(JSON.parse(fs.readFileSync(f)).filter(t=>!t.cancelado),null,2))"
```

Después de la limpieza, la versión anterior puede volver a usar el número de un turno cancelado.

## Observability

- **Métricas:** ninguna; app local sin telemetría.
- **Logs:** la CLI imprime el resultado o el motivo del rechazo, con código de salida 1.
- **Alertas:** no aplica.

## ADRs

Ninguno: el campo nuevo es opcional y se puede revertir con el paso de limpieza.

## Open Questions

Ninguna.
