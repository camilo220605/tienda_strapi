export default {
  routes: [
    // Crear tienda (POST)
    {
      method: 'POST',
      path: '/tiendas',
      handler: 'tienda.create', // usa el controller por defecto
      config: { auth: false },  // o true si necesitas autenticación
    },

    // Consultas
    {
      method: 'GET',
      path: '/tiendas/:nombre/vendedores',
      handler: 'tienda.vendedores',
      config: { auth: false },
    },
    {
      method: 'GET',
      path: '/vendedores/:nombre/tienda',
      handler: 'tienda.tiendaDeVendedor',
      config: { auth: false },
    },
    {
      method: 'GET',
      path: '/tiendas-with-count',
      handler: 'tienda.listarConConteo',
      config: { auth: false },
    },
  ],
};
