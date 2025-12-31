import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LivreService } from './services/livre.service';
import { Livre } from './models/livre.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule], // Obligatoire pour utiliser *ngFor
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  livres: Livre[] = [];

  constructor(private livreService: LivreService) {}

  ngOnInit(): void {
    this.livreService.getLivres().subscribe({
      next: (data) => {
        this.livres = data;
        console.log('Livres reçus :', data);
      },
      error: (err) => console.error('Erreur de liaison avec l\'API Java :', err)
    });
  }
}