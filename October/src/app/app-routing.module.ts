import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WelcomeComponent } from './navigatingcomponents/welcome/welcome.component';
import { ProductsComponent } from './navigatingcomponents/products/products.component';
import { PagenotfoundComponent } from './navigatingcomponents/pagenotfound/pagenotfound.component';
import { ProductdetailsComponent } from './navigatingcomponents/productdetails/productdetails.component';

const routes: Routes = [
  {
    path:'',component:WelcomeComponent
  },
  {
    path:'products',component:ProductsComponent
  },{
    path:'productdetail/:productid',component:ProductdetailsComponent
  },
  {
    path:'**',component:PagenotfoundComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
