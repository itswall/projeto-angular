import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { AboutComponent } from './about/about.component'; // Importe o novo componente

export const routes: Routes = [
    { path: '', component: AppComponent }, // Página principal ou "Home"
    { path: 'about', component: AboutComponent }, // Rota para o componente About
    // Adicione outras rotas aqui
  ];
  
  @NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
  })
  export class AppRoutingModule { }

