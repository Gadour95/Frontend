import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './navbar/navbar.component';
import { FooterComponent } from './footer/footer.component';
import { AddProductComponent } from './products/add-product/add-product.component';
import { ListProductComponent } from './products/list-product/list-product.component';
import { SearchComponent } from './products/search/search.component';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { UpdateProductComponent } from './products/update-product/update-product.component';
import { CommentProductComponent } from './comments/comment-product/comment-product.component';
import { SubscribeComponent } from './auth/subscribe/subscribe.component';
import { LoginComponent } from './auth/login/login.component';
import { authInterceptorProvider } from './services/authinterceptor.service';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    FooterComponent,
    AddProductComponent,
    ListProductComponent,
    SearchComponent,
    UpdateProductComponent,
    CommentProductComponent,
    SubscribeComponent,
    LoginComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule
  ],
  providers: [authInterceptorProvider],
  bootstrap: [AppComponent]
})
export class AppModule { }
