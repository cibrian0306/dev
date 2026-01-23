import { Routes } from '@angular/router';

export const routes: Routes = [
  { 
    path: '', 
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent),
    title: 'Industrial Garmisa - Inicio'
  },
  { 
    path: 'servicios', 
    loadComponent: () => import('./pages/services/services.component').then(m => m.ServicesComponent),
    title: 'Industrial Garmisa - Servicios'
  },
  { 
    path: 'contacto', 
    loadComponent: () => import('./pages/contact/contact.component').then(m => m.ContactComponent),
    title: 'Industrial Garmisa - Contacto'
  },
  { 
    path: 'nosotros', 
    loadComponent: () => import('./pages/about/about.component').then(m => m.AboutComponent),
    title: 'Industrial Garmisa - Nosotros'
  },
  { 
    path: '**', 
    redirectTo: '', 
    pathMatch: 'full' 
  }
];