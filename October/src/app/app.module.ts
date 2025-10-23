import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import{HttpClientModule}from'@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './commoncomponents/navbar/navbar.component';
import { FooterComponent } from './commoncomponents/footer/footer.component';
import { WelcomeComponent } from './navigatingcomponents/welcome/welcome.component';
import { PagenotfoundComponent } from './navigatingcomponents/pagenotfound/pagenotfound.component';
import { ProductsComponent } from './navigatingcomponents/products/products.component';
import { RegisterComponent } from './navigatingcomponents/register/register.component';
import { ReactiveFormsModule } from '@angular/forms';
import { ProductdetailsComponent } from './navigatingcomponents/productdetails/productdetails.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    FooterComponent,
    WelcomeComponent,
    PagenotfoundComponent,
    ProductsComponent,
    RegisterComponent,
    ProductdetailsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
