# Backlog: Cancelar turnos

| Campo | Valor |
|---|---|
| Estado | Draft |
| Flow | cancelar-turnos |
| Versión | 00496feabc40 |
| Stories | 1 |

> Borrador de criterios de aceptación. Lo aprueba una persona con rol product-manager desde el link de aprobación; si hay que cambiar algo, el PMO reenvía el borrador y el link anterior deja de valer.

## Épica: Cancelar turnos

Quien atiende la agenda cancela turnos desde la CLI, a pedido del cliente, hasta 24 horas antes. PRD y RFC en docs/sdlc/Turnos GitHub/cancelar-turnos/.

## Stories

### 1. Cancelar un turno desde la CLI

Agregar la cancelación con baja lógica en la agenda y el comando en la CLI, según el RFC. Incluye tests y README.

**Criterios de aceptación**

- [ ] Con 24 horas o más de anticipación (24 horas exactas incluidas), `turnos cancelar <número>` informa número, cliente e inicio del turno cancelado, y `turnos listar` ya no lo muestra
- [ ] Un turno pasado, uno con menos de 24 horas, un número inexistente o ya cancelado y un argumento que no es un número se rechazan con un mensaje que explica el motivo y código de salida 1, sin modificar los turnos guardados
- [ ] Después de cancelar, el mismo horario se puede volver a reservar y el turno nuevo recibe un número nunca usado, incluso si se canceló el último y la reserva se hace en otra ejecución
- [ ] Un `turnos.json` creado con la versión anterior se lista y permite cancelar sin pasos manuales, y las pruebas existentes de reserva y listado siguen pasando
- [ ] El README documenta el comando de cancelación y el límite de 24 horas
