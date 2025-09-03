import { Cita } from "../app/shared/models/cita";

/**
 * Define las columnas que se pueden mostrar en la tabla de usuarios.
 * Cada objeto representa una columna.
 * - header: El texto que se mostrará en el encabezado de la tabla.
 * - columnDef: El nombre de la propiedad en el objeto de datos (acepta anidación con puntos).
 */
export const DEFINICION_COLUMNAS = [
  {
    header: 'ID',
    columnDef: 'id'
  },
  {
    header: 'Nombre Completo',
    columnDef: 'name'
  },
  {
    header: 'Nombre de Usuario',
    columnDef: 'username'
  },
  {
    header: 'Correo Electrónico',
    columnDef: 'email'
  },
  {
    header: 'Calle',
    columnDef: 'address.street' // Acceso a propiedad anidada
  },
  {
    header: 'Apartamento',
    columnDef: 'address.suite'
  },
  {
    header: 'Ciudad',
    columnDef: 'address.city'
  },
  {
    header: 'Código Postal',
    columnDef: 'address.zipcode'
  },
  {
    header: 'Latitud',
    columnDef: 'address.geo.lat' // Acceso a doble anidación
  },
  {
    header: 'Longitud',
    columnDef: 'address.geo.lng'
  }
];

/**
 * Define las columnas que se mostrarán por defecto en la tabla.
 * Es un arreglo de strings que debe coincidir con los valores 'columnDef' de arriba.
 * Puedes modificar este arreglo para cambiar las columnas visibles.
 */
export const COLUMNAS_VISIBLES = [
  'id',
  'name',
  'username',
  'email',
  'address.city'
];

export const CITAS_VISIBLES:Cita[] = [
  {
    id: 1,
    nombre: 'Ana',
    fotoUrl: 'https://picsum.photos/id/237/300/200',
    fecha: new Date(),
    lugar: 'Café Central',
    descripcion: 'Tomar un café.',
    estado: 'Confirmada'
  },
  {
    id: 2,
    nombre: 'Luis',
    fotoUrl: 'https://picsum.photos/id/238/300/200',
    fecha: new Date(Date.now() + 86400000),
    lugar: 'Parque del Sol',
    descripcion: 'Paseo por el parque.',
    estado: 'Pendiente'
  },
];
