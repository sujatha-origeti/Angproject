
import { Component } from '@angular/core';
import { Products } from 'src/app/models/products';
import { ProductService } from 'src/app/service/product.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent {
  product:Products[]=[];
constructor(private service:ProductService){}
ngOnInit():void{
this.service.getall().subscribe(data=>this.product=data);
}
getproducts(){}
}
