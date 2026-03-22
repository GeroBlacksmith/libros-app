import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApiResponse } from '../models/libros';

@Injectable({ providedIn: 'root' })
export class LibrosService {
  private apiUrl = 'http://localhost:3000/api/libros';

  constructor(private http: HttpClient) {}

  getLibros(offset: number, limit: number) {
    const params = new HttpParams()
      .set('offset', offset.toString())
      .set('limit', limit.toString());
    
    return this.http.get<ApiResponse>(this.apiUrl, { params });
  }
}