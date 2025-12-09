import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { ListProductComponent } from './products/list-product/list-product.component';
import { AddProductComponent } from './products/add-product/add-product.component';
import { SearchComponent } from './products/search/search.component';
import { UpdateProductComponent } from './products/update-product/update-product.component';
import { CommentProductComponent } from './comments/comment-product/comment-product.component';
import { SubscribeComponent } from './auth/subscribe/subscribe.component';
import { LoginComponent } from './auth/login/login.component';

const routes: Routes = [
  { path: '', component: ListProductComponent },
  { path: 'products', component: ListProductComponent },
  { path: 'add-product', component: AddProductComponent },
  { path: 'search-product', component: SearchComponent },
  { path: 'update-product/:id', component: UpdateProductComponent },
  { path: 'comment-product/:id', component: CommentProductComponent },
  { path: 'subscribe', component: SubscribeComponent },
  { path: 'login', component: LoginComponent }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
