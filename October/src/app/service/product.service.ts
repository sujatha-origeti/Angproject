import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Products } from '../models/products';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
private url="http://localhost:8085/api/v1/allproducts"
private baseurl="http://localhost:8085/api/v1/product"
  constructor(private http:HttpClient) { }
  getall():Observable<Products[]>{
    return this.http.get<Products[]>(`${this.url}`)
  }
  addproduct(user:Products):Observable<Products>{
    return this.http.post<Products>(`${this.baseurl}`,user)
  }
}