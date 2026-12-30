// Agenda de turnos en memoria. `ahora` se inyecta para poder testear.
export function crearAgenda({ turnos = [], ahora = () => new Date() } = {}) {
  const lista = turnos.map((t) => ({ ...t }));

  function reservar(cliente, inicio) {
    if (!cliente?.trim()) throw new Error('Falta el nombre del cliente');
    const fecha = new Date(inicio);
    if (Number.isNaN(fecha.getTime())) throw new Error('Fecha inválida');
    if (fecha <= ahora()) throw new Error('El turno tiene que ser en el futuro');
    const iso = fecha.toISOString();
    if (lista.some((t) => t.inicio === iso)) throw new Error('Ese horario ya está reservado');
    const id = lista.reduce((max, t) => Math.max(max, t.id), 0) + 1;
    const turno = { id, cliente: cliente.trim(), inicio: iso };
    lista.push(turno);
    return { ...turno };
  }

  function listar() {
    return lista.map((t) => ({ ...t })).sort((a, b) => a.inicio.localeCompare(b.inicio));
  }

  return { reservar, listar };
}
