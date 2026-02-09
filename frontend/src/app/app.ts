import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Fullstack Angular + Node.js');
  protected isDarkMode = signal(false);
  protected connectionMessage = signal('');

  private readonly API_URL = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  toggleDarkMode(): void {
    this.isDarkMode.update(value => !value);
    document.body.classList.toggle('dark-mode');
  }

  testConnection(): void {
    this.http.get<{ message: string }>(`${this.API_URL}/api/connection`)
      .subscribe({
        next: (response) => {
          this.connectionMessage.set(response.message);
        },
        error: (error) => {
          this.connectionMessage.set('Error: No se pudo conectar con el backend');
          console.error('Error de conexión:', error);
        }
      });
  }
}
