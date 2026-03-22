export interface Libro {
  id: number;
  titulo: string;
  autor: string;
  genero: string;
}

export interface ApiResponse {
  data: Libro[];
  totalRecords: number;
}