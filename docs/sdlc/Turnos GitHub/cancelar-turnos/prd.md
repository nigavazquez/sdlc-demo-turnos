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

Quien atiende la agenda va a poder cancelar un turno futuro desde la línea de comandos. El horario queda libre para reservarlo de nuevo.

## Visión y Estrategia

La app es un ejemplo de demostración. Completa el ciclo básico de la agenda (reservar, listar, cancelar). No hay un OKR asociado.

## Problema

- **Problema**: quien atiende la agenda no puede cancelar un turno, así que el horario queda ocupado para siempre.
- **Evidencia**: hoy la app sólo permite reservar y listar. Es una demo con datos inventados, sin tickets ni métricas de uso.
- **Oportunidad**: recuperar horarios que ya no se van a usar.

## Usuarios

- **Persona que atiende la agenda**: usa la línea de comandos y es la única que gestiona los turnos. Cuando un turno se cae, no puede liberar el horario.

## Métricas de éxito

| Métrica | Baseline | Target | Plazo |
|---|---|---|---|
| Turnos futuros que se pueden cancelar desde la línea de comandos | 0% | 100% | Al publicar (Q1 2027) |
| Turnos pasados que se logran cancelar | 0 (no existe la cancelación) | 0 | Al publicar (Q1 2027) |
| Números de turno reutilizados después de una cancelación | 0 (no existe la cancelación) | 0 | Al publicar (Q1 2027) |

- **North Star Metric**: porcentaje de turnos futuros que se pueden cancelar desde la línea de comandos.
- **Métricas de Salud**: el 100% de las pruebas existentes de reserva y listado sigue pasando.

Las métricas se verifican con pruebas, porque no hay datos de uso.

## Propuesta de Valor / Hipótesis

> Creemos que al hacer **posible cancelar un turno** para **quien atiende la agenda**, lograremos **que el horario vuelva a estar disponible**, y lo sabremos cuando **el 100% de los turnos futuros se pueda cancelar y su horario se pueda reservar de nuevo**.

## Requisitos Funcionales

- **REQ-1**: El sistema debe permitir cancelar un turno futuro indicando su número.
- **REQ-2**: El sistema debe permitir hacerlo desde la línea de comandos con `turnos cancelar <número>`, sin pedir confirmación, informando qué turno se canceló.
- **REQ-3**: El sistema debe rechazar la cancelación de un turno pasado y explicar el motivo. Un turno es pasado desde su hora de inicio, incluida.
- **REQ-4**: El sistema debe rechazar un número que no existe o que ya fue cancelado y explicar el motivo.
- **REQ-5**: El sistema debe permitir volver a reservar el horario de un turno cancelado.
- **REQ-6**: El sistema no debe volver a asignar el número de un turno cancelado, tampoco en usos posteriores de la app.
- **REQ-7**: El sistema debe mostrar en el listado sólo los turnos vigentes.

## Requisitos No Funcionales

- **Compatibilidad**: el 100% de los turnos guardados antes del cambio se sigue listando y se puede cancelar si es futuro, sin pasos manuales.
- **Integridad**: una cancelación rechazada no modifica ningún turno guardado.
- **Performance, seguridad y disponibilidad**: sin requisitos nuevos; la app es local y de un solo usuario.

## Alcance

- Cancelar un turno futuro por su número desde la línea de comandos.
- Mensaje de resultado o de error.
- Volver a reservar el horario liberado, con un número nuevo.

## Fuera de alcance

- Reprogramar un turno. Razón: se puede cancelar y reservar de nuevo.
- Deshacer una cancelación. Razón: se puede volver a reservar.
- Registrar el motivo de la cancelación. Razón: nadie lo consulta hoy.
- Ver un historial de turnos cancelados. Razón: no hay un uso definido.
- Avisar al cliente. Razón: la app no guarda datos de contacto.
- Que el cliente cancele por su cuenta. Razón: la app no tiene usuarios ni permisos.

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

Ninguna.

## Referencias / Mockups

- README del repo `nigavazquez/sdlc-demo-turnos`.
