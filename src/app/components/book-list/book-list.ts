import { Component, inject } from '@angular/core';
import { Book } from '../../book';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-book-list',
  imports: [
    FormsModule,
    MatIconModule,
    MatButtonModule,
    MatCheckboxModule,
    MatCardModule,
    MatChipsModule,
    CommonModule,
  ],
  templateUrl: './book-list.html',
  styleUrl: './book-list.css',
})
export class BookList {
  public showAvailableOnly: boolean = false;
  private snackBar = inject(MatSnackBar);

  public books: Book[] = [
    {
      id: 1,
      title: '1984',
      author: 'George Orwell',
      category: 'Roman',
      year: 1949,
      available: true,
    },
    {
      id: 2,
      title: 'Clean Code',
      author: 'Robert C. Martin',
      category: 'Informatique',
      year: 2008,
      available: true,
    },
    {
      id: 3,
      title: 'Le Petit Prince',
      author: 'Antoine de Saint-Exupéry',
      category: 'Enfant',
      year: 1943,
      available: false,
    },
  ];

  public deleteBook(book: Book) {
    this.books = this.books.filter((b) => b.id !== book.id);
    this.snackBar.open('Livre supprimé');
  }
}
