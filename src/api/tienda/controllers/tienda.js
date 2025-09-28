"use strict";

const { Filters } = require("@strapi/strapi/admin");

//tienda controller

const { createCoreController } = require("@strapi/strapi").factories;

module.exports = createCoreController('api::tienda.tienda', ({ strapi }) => ({
    async create(ctx ) {
        const {  id_tienda, id_vendedor } = ctx.request.body.data;

        //verifica que almenos exista un vendedor en una tienda
        const existVenTienda = await strapi.entyservice.findmany('api::tienda.tienda', {
            Filters: { id_vendedor, id_tienda},
        });

        if (existVenTienda.length > 0) {
            return ctx.badRequest("No existe ningun vendedor vinculado a esta tienda");
        }
    }
}))