import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  services = [
    {
      icon: 'fas fa-water',
      title: 'Perforación de Pozos',
      description: 'Perforación de pozos profundos con tecnología de vanguardia.'
    },
    {
      icon: 'fas fa-industry',
      title: 'Fabricación Industrial',
      description: 'Diseño y fabricación de componentes industriales.'
    },
    {
      icon: 'fas fa-robot',
      title: 'Automatización',
      description: 'Sistemas de automatización industrial.'
    },
    {
      icon: 'fas fa-tools',
      title: 'Mantenimiento',
      description: 'Mantenimiento preventivo y correctivo.'
    },
    {
      icon: 'fas fa-clipboard-check',
      title: 'Consultoría',
      description: 'Asesoramiento especializado en proyectos.'
    },
    {
      icon: 'fas fa-hard-hat',
      title: 'Ingeniería',
      description: 'Soluciones de ingeniería personalizadas.'
    }
  ];
}