import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::tienda.tienda', ({ strapi }) => ({

  // i. Consultar los vendedores que trabajan en una tienda específica (por nombre de tienda)
  async vendedores(ctx) {
    const { nombre } = ctx.params;

    if (!nombre) {
      return ctx.badRequest('❌ Debes enviar el nombre de la tienda en la URL.');
    }

    const tienda = await strapi.db.query('api::tienda.tienda').findOne({
      where: { nombre_tienda: nombre },
      populate: { vendedors: true },
    });

    if (!tienda) {
      return ctx.notFound(`❌ No existe una tienda con el nombre "${nombre}".`);
    }

    return (tienda as any).vendedors.map((v: any) => ({
      id: v.id,
      nombre: `${v.nombre_vendedor} ${v.apellido}`,
      fecha_contratacion: v.fecha_contratacion,
    }));
  },

  // ii. Obtener información sobre la tienda a la que está asignado un vendedor (por nombre completo)
  async tiendaDeVendedor(ctx) {
    const { nombre } = ctx.params;

    if (!nombre) {
      return ctx.badRequest('❌ Debes enviar el nombre del vendedor en la URL.');
    }

    const [nombre_vendedor, apellido] = nombre.split(' ');
    if (!nombre_vendedor || !apellido) {
      return ctx.badRequest('❌ El nombre del vendedor debe estar en formato "Nombre Apellido".');
    }

    const vendedor = await strapi.db.query('api::vendedor.vendedor').findOne({
      where: { nombre_vendedor, apellido },
      populate: { tienda: true },
    });

    if (!vendedor) {
      return ctx.notFound(`❌ No existe un vendedor con el nombre "${nombre}".`);
    }

    if (!vendedor.tienda) {
      return ctx.notFound(`❌ El vendedor "${nombre}" no está asignado a ninguna tienda.`);
    }

    return {
      id: vendedor.tienda.id,
      nombre: vendedor.tienda.nombre_tienda,
      direccion: vendedor.tienda.direccion,
      telefono: vendedor.tienda.telefono,
      email: vendedor.tienda.email,
    };
  },

  // iii. Listar todas las tiendas junto con el número de vendedores asignados
  async listarConConteo(ctx) {
    const tiendas = await strapi.db.query('api::tienda.tienda').findMany({
      populate: { vendedors: true },
    });

    return (tiendas as any[]).map((tienda) => ({
      id: tienda.id,
      nombre: tienda.nombre_tienda,
      numero_vendedores: tienda.vendedors ? tienda.vendedors.length : 0,
    }));
  },

}));
