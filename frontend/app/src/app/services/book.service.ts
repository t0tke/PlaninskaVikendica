import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Book } from '../models/book';

@Injectable({
  providedIn: 'root'
})
export class BookService {

  constructor() { }
  
    private httpClient = inject(HttpClient)
  
    getAll(){
      return this.httpClient.get<Book[]>("http://localhost:4000/books/getAll")
    }
}
