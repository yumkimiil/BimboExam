export interface Cita {
  id: number;
  nombre: string;
  fotoUrl: string;
  fecha: Date;
  lugar: string;
  descripcion: string;
  estado: 'Confirmada' | 'Pendiente' | 'Cancelada';
}