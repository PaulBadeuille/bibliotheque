import { Component, signal } from '@angular/core';
import { BookList } from "./components/book-list/book-list";
import { MatToolbar } from '@angular/material/toolbar';
import { MatIconModule } from "@angular/material/icon";
import { MatIconButton } from '@angular/material/button';

@Component({
  selector: 'app-root',
  imports: [BookList, MatToolbar, MatIconModule, MatIconButton],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('bibliotheque');
}
