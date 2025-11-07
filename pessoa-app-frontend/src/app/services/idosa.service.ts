import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Idosa } from '../models/idosa.model';

@Injectable({
  providedIn: 'root'
})
export class IdosaService {
  private apiUrl =  'http://localhost:8080/api/idosas'; // URL do teu backend

  constructor(private http: HttpClient) {}

  getAll(): Observable<Idosa[]> {
    return this.http.get<Idosa[]>(this.apiUrl);
  }

  getById(id: number): Observable<Idosa> {
    return this.http.get<Idosa>(`${this.apiUrl}/${id}`);
  }

  create(idosa: Idosa): Observable<Idosa> {
    return this.http.post<Idosa>(this.apiUrl, idosa);
  }

  updateById(id: number, idosa: Idosa): Observable<Idosa> {
    return this.http.put<Idosa>(`${this.apiUrl}/${id}`, idosa);
  }

  deleteById(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}