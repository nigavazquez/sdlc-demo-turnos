# PRD: Cancelar turnos

| Campo | Valor |
|---|---|
| Autor | Nicolas Vazquez |
| Vertical | Agenda de turnos |
| Q / Año | Q1 / 2027 |
| Tipo de Iniciativa | New Feature |
| Prioridad | Media |
| Estado | Draft |
| Fecha | 2026-12-31 |

## Resumen Ejecutivo

Los turnos se van a poder cancelar hasta 24 horas antes, desde la línea de comandos. El horario queda libre para reservarlo de nuevo.

## Visión y Estrategia

La app es un ejemplo de demostración. Completa el ciclo básico de la agenda (reservar, listar, cancelar). No hay un OKR asociado.

## Problema

- **Problema**: los clientes no pueden cancelar un turno y los horarios quedan ocupados.
- **Evidencia**: hoy la app sólo permite reservar y listar. Es una demo con datos inventados, sin tickets ni métricas de uso.
- **Oportunidad**: recuperar horarios que ya no se van a usar.

## Usuarios

- **Cliente con un turno reservado**: no puede cancelarlo cuando no va a asistir.
- **Persona que atiende la agenda**: usa la línea de comandos y gestiona los turnos. No puede liberar un horario que el cliente no va a usar.

## Métricas de éxito

| Métrica | Baseline | Target | Plazo |
|---|---|---|---|
| Turnos con 24 horas o más de anticipación que se pueden cancelar | 0% | 100% | Al publicar (Q1 2027) |
| Turnos pasados o con menos de 24 horas de anticipación que se logran cancelar | 0 (no existe la cancelación) | 0 | Al publicar (Q1 2027) |
| Números de turno reutilizados después de una cancelación | 0 (no existe la cancelación) | 0 | Al publicar (Q1 2027) |

- **North Star Metric**: porcentaje de turnos con 24 horas o más de anticipación que se pueden cancelar.
- **Métricas de Salud**: el 100% de las pruebas existentes de reserva y listado sigue pasando.

Las métricas se verifican con pruebas, porque no hay datos de uso.

## Propuesta de Valor / Hipótesis

> Creemos que al hacer **posible cancelar un turno** para **los clientes que no van a asistir**, lograremos **que el horario vuelva a estar disponible**, y lo sabremos cuando **el 100% de los turnos cancelables libere su horario para una nueva reserva**.

## Requisitos Funcionales

- **REQ-1**: El sistema debe permitir cancelar un turno, indicando su número, hasta 24 horas antes de su inicio. Con exactamente 24 horas todavía se puede.
- **REQ-2**: El sistema debe permitir hacerlo desde la línea de comandos con `turnos cancelar <número>`, sin pedir confirmación, informando qué turno se canceló.
- **REQ-3**: El sistema debe rechazar la cancelación de un turno pasado y explicar el motivo. Un turno es pasado desde su hora de inicio, incluida.
- **REQ-4**: El sistema debe rechazar la cancelación cuando faltan menos de 24 horas y explicar el motivo.
- **REQ-5**: El sistema debe rechazar un número que no existe o que ya fue cancelado y explicar el motivo.
- **REQ-6**: El sistema debe permitir volver a reservar el horario de un turno cancelado.
- **REQ-7**: El sistema no debe volver a asignar el número de un turno cancelado, tampoco en usos posteriores de la app.
- **REQ-8**: El sistema debe mostrar en el listado sólo los turnos vigentes.

## Requisitos No Funcionales

- **Compatibilidad**: el 100% de los turnos guardados antes del cambio se sigue listando y se puede cancelar si faltan 24 horas o más, sin pasos manuales.
- **Integridad**: una cancelación rechazada no modifica ningún turno guardado.
- **Performance, seguridad y disponibilidad**: sin requisitos nuevos; la app es local y de un solo usuario.

## Alcance

- Cancelar un turno por su número, hasta 24 horas antes, desde la línea de comandos.
- Mensaje de resultado o de error.
- Volver a reservar el horario liberado, con un número nuevo.

## Fuera de alcance

- Cobros. Razón: decisión de producto; no hay cargos ni reembolsos por cancelar.
- Avisos. Razón: decisión de producto; no se notifica a nadie.
- Reprogramar un turno. Razón: se puede cancelar y reservar de nuevo.
- Deshacer una cancelación. Razón: se puede volver a reservar.
- Registrar el motivo de la cancelación. Razón: nadie lo consulta hoy.
- Ver un historial de turnos cancelados. Razón: no hay un uso definido.

## Riesgos

| Riesgo | Probabilidad (L/M/H) | Impacto (L/M/H) | Mitigación |
|---|---|---|---|
| Cancelar el turno equivocado por un número mal escrito | M | M | El mensaje informa qué turno se canceló, para reservarlo de nuevo |
| Los turnos ya guardados dejan de funcionar con el cambio | L | H | Probar con turnos guardados antes del cambio |
| Se repite un número después de cerrar y volver a usar la app | M | M | Probar la cancelación del último turno seguida de una reserva en otro uso |

## Dependencias

| Servicio / Equipo | Referente | Resuelto |
|---|---|---|
| Ninguno externo | No aplica | Sí |

## Preguntas abiertas

- ¿El cliente cancela por su cuenta desde la línea de comandos, o se lo pide a quien atiende la agenda? Este borrador supone lo segundo: la app no tiene usuarios ni permisos. Dueño: Nicolas Vazquez. Fecha objetivo: antes del RFC.

## Referencias / Mockups

- README del repo `nigavazquez/sdlc-demo-turnos`.
