import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './navbar/navbar.component';
import { FooterComponent } from './footer/footer.component';
import { AddProjectComponent } from './projects/add-project/add-project.component';
import { ListProjectComponent } from './projects/list-project/list-project.component';
import { SearchProjectComponent } from './projects/search-project/search-project.component';
import { SearchComponent } from './projects/search/search.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    FooterComponent,
    AddProjectComponent,
    ListProjectComponent,
    SearchProjectComponent,
    SearchComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
