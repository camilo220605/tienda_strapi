module.exports = {
    routes: [
      // ...otras rutas generadas por Strapi
  
      {
        method: 'GET',
        path: '/tiendas/:id/vendedores',
        handler: 'tienda.vendedoresPorTienda',
        config: {
          policies: [],
          auth: false,
        },
      },
      {
        method: 'GET',
        path: '/tienda-de-vendedor/:id',
        handler: 'tienda.tiendaPorVendedor',
        config: {
          policies: [],
          auth: false,
        },
      },
      {
        method: 'GET',
        path: '/tiendas-con-cantidad-vendedores',
        handler: 'tienda.tiendasConCantidadDeVendedores',
        config: {
          policies: [],
          auth: false,
        },
      },
    ],
  };
  