import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BookService {
  constructor(private http: HttpClient) {}

  getBooksList(): Observable<any> {
    return this.http.get('https://openlibrary.org/subjects/computers.json');
  }

  getBookById(id: string): Observable<any> {
    return this.http.get(`https://openlibrary.org/works/${id}.json`);
  }
}
