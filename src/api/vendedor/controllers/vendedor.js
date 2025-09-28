"use strict";

//vendedor tienda

const { createCoreController } = require("@strapi/strapi").factories;
module.exports = createCoreController('api::vendedor.vendedor', ({ strapi }) => ({
    async create(ctx) {
        try {
            const { id_vendedor, id_tienda } = ctx.request.body.data;
            // verifica si el vendedro ya esta en otra tienda
            const venInTienda = await strapi.entyservice.findmany('api::vendedor.vendedor',  {
                Filters: { id_vendedor},
                populate: { tienda: true },
        });
        if (venInTienda.length > 0) {
            return ctx.badRequest("El vendedor ya está asignado a una tienda.");
        }

        // Obtener la información actual del vendedor
        const vendedor = await strapi.entityService.findOne("api::vendedor.vendedor", id_vendedor, {
          populate: { tienda: true },
        });

        if (vendedor.tienda) {
          return ctx.badRequest("El vendedor ya está asignado a una tienda y no puede cambiarse.");
        }
        //crear vendedor si no esta en otra tienda
        const Response = await super.create(ctx);
        return Response;
    }catch (error){
        ctx.throw(500, "Error interno al asignar el vendedor a la tienda.");
      }

    },
}));