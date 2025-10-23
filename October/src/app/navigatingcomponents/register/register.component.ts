import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProductService } from 'src/app/service/product.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  formgroup!:FormGroup;
constructor(private service:ProductService,private fb:FormBuilder){
this.formgroup=this.fb.group({
  productid:['',[Validators.required]],
  productname:['',[Validators.required],Validators.minLength(4),Validators.maxLength(6)],
  productaddress:['',[Validators.required]],
  productrating:['',[Validators.required],Validators.min(1),Validators.max(5)],
  productprice:['',[Validators.required],Validators.min(5000),Validators.max(100000)]
})
}
Onsubmit(){
  if(this.formgroup.valid){
this.service.addproduct(this.formgroup.value).subscribe(()=>{
  alert("successfully inserted")
  this.formgroup.reset();
})
  }
  else{
    alert("Details Invalid");
  }
}
}
