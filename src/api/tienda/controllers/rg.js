'use strict';

module.exports = {
  // i. Consultar los vendedores que trabajan en una tienda específica
  async vendedoresPorTienda(ctx) {
    const tiendaId = ctx.params.id;

    const vendedores = await strapi.entityService.findMany('api::vendedor.vendedor', {
      filters: {
        tienda: tiendaId,
      },
      populate: ['tienda'],
    });

    return vendedores;
  },

  // ii. Obtener la tienda a la que está asignado un vendedor
  async tiendaPorVendedor(ctx) {
    const vendedorId = ctx.params.id;

    const vendedor = await strapi.entityService.findOne('api::vendedor.vendedor', vendedorId, {
      populate: ['tienda'],
    });

    if (!vendedor) {
      return ctx.notFound('Vendedor no encontrado');
    }

    return vendedor.tienda;
  },

  // iii. Listar todas las tiendas con el número de vendedores
  async tiendasConCantidadDeVendedores(ctx) {
    const tiendas = await strapi.entityService.findMany('api::tienda.tienda', {
      populate: ['vendedores'],
    });

    const resultado = tiendas.map((tienda) => ({
      id: tienda.id,
      nombre: tienda.nombre,
      cantidadVendedores: tienda.vendedores.length,
    }));

    return resultado;
  },
};
