import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LibrosTableComponent } from './components/libros-table.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,LibrosTableComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'libros-app';
}
