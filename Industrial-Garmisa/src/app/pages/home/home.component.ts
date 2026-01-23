import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule], // QUITA HeroBannerComponent y ServiceCardComponent
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  services = [
    {
      icon: 'fas fa-industry',
      title: 'Fabricación Industrial',
      description: 'Diseño y fabricación de maquinaria industrial personalizada'
    },
    {
      icon: 'fas fa-cogs',
      title: 'Automatización',
      description: 'Sistemas de automatización para procesos industriales'
    },
    {
      icon: 'fas fa-tools',
      title: 'Mantenimiento',
      description: 'Mantenimiento preventivo y correctivo de maquinaria'
    },
    {
      icon: 'fas fa-lightbulb',
      title: 'Consultoría',
      description: 'Asesoramiento especializado en procesos industriales'
    }
  ];
}