import { errors } from '@strapi/utils';
const { ValidationError } = errors;

export default {
  async beforeCreate(event) {
    const { data } = event.params;

    if (!data.vendedores_nombres || data.vendedores_nombres.length === 0) {
      throw new ValidationError('❌ Cada tienda debe tener al menos un vendedor asignado.');
    }

    const vendedoresIds: number[] = [];

    for (const nombreCompleto of data.vendedores_nombres) {
      if (typeof nombreCompleto !== 'string') {
        throw new ValidationError('❌ Cada vendedor debe ser un string con formato "Nombre Apellido".');
      }

      const [nombre_vendedor, apellido] = nombreCompleto.split(' ');
      if (!nombre_vendedor || !apellido) {
        throw new ValidationError(`❌ Formato inválido para "${nombreCompleto}". Debe ser "Nombre Apellido".`);
      }

      const vendedor = await strapi.db.query('api::vendedor.vendedor').findOne({
        where: { nombre_vendedor, apellido, tienda: null },
      });

      if (!vendedor) {
        throw new ValidationError(`❌ No existe un vendedor libre con el nombre "${nombreCompleto}".`);
      }

      vendedoresIds.push(vendedor.id);
    }

    // Guardamos la info en state para usar después
    event.state = { vendedoresIds };

    // Relación para que Strapi conecte al crear
    data.vendedors = {
      connect: vendedoresIds.map((id) => ({ id })),
    };
  },

  async afterCreate(event) {
    const { result, state } = event;
    const vendedoresIds: number[] = state?.vendedoresIds || [];

    // Refuerzo: asegurar que la relación tienda esté seteada en vendedor
    for (const id of vendedoresIds) {
      await strapi.db.query('api::vendedor.vendedor').update({
        where: { id },
        data: { tienda: result.id },
      });
    }

    // 🚨 Ahora sí, eliminar el campo auxiliar
    delete result.vendedores_nombres;
  },
};
