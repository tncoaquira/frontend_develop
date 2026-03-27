
export const tipoCuenta =
{
  CUENTA_AHORRO: 'AHO',
  CUENTA_CORRIENTE: 'CTE',
}
export const tipoOperacion =
{
  deposito:{
    nombre: 'Deposito',
    codigo: 'D',
  },
  retiro:{
    nombre: 'Retiro',
    codigo: 'R',
  },
}
export const MODULOS_ADMIN = [
    {
      estado: 'ACTIVO',
      id: '1',
      label: 'Principal',
      url: '/principal',
      nombre: 'principal',
      propiedades: {
        icono: 'home',
        orden: 1,
        descripcion: 'Sección principal',
      },
      subModulo: [
        {
          estado: 'ACTIVO',
          id: '1',
          label: 'Inicio',
          url: '/admin/inicio',
          nombre: 'inicio',
          propiedades: {
            icono: 'home',
            orden: 1,
            descripcion: 'Vista de bienvenida con características del sistema',
          },
        },
        {
          estado: 'ACTIVO',
          id: '2',
          label: 'Cuentas',
          url: '/admin/cuentas',
          nombre: 'Cuentas',
          propiedades: {
            icono: 'home',
            orden: 1,
            descripcion: 'Administrar cuentas bancarias',
          },
        },
        {
            estado: 'ACTIVO',
            id: '2',
            label: 'Trasacciones',
            url: '/admin/trasacciones',
            nombre: 'transacciones',
            propiedades: {
              icono: 'home',
              orden: 1,
              descripcion: 'Realilzar trasacciones',
            },
          },
      ],
    },
    {
      estado: 'ACTIVO',
      id: '11',
      label: 'Configuracion',
      url: '/configuracion',
      nombre: 'configuracion',
      propiedades: {
        icono: 'home',
        orden: 3,
      },
      subModulo: [
        {
          estado: 'ACTIVO',
          id: '20',
          label: 'Parametros',
          url: '/admin/parametros',
          nombre: 'parametros',
          propiedades: {
            icono: 'checklist_rtl',
            orden: 4,
            descripcion: 'parametros del sistema',
          },
        },
      ],
    },
  ]
