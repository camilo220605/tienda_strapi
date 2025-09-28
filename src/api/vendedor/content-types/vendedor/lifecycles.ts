import { errors } from '@strapi/utils';
const { ValidationError } = errors;

export default {
  async beforeUpdate(event) {
    const { where, data } = event.params;

    // Traemos el vendedor actual
    const vendedorActual = await strapi.db.query('api::vendedor.vendedor').findOne({
      where,
      populate: ['tienda'],
    });

    // Si el vendedor ya tiene tienda y se intenta asignar a otra
    if (data.tienda && vendedorActual?.tienda?.id !== data.tienda) {
      throw new ValidationError(
        `❌ El vendedor "${vendedorActual.nombre}" ya está asignado a la tienda "${vendedorActual.tienda?.nombre}". No puede cambiar a otra tienda.`
      );
    }
  },
};
