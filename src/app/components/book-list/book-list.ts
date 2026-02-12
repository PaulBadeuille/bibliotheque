import { Component, inject } from '@angular/core';
import { Book } from '../../book';
import { FormsModule } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { BookItem } from '../book-item/book-item';
import { MatCheckbox } from '@angular/material/checkbox';

@Component({
  selector: 'app-book-list',
  imports: [FormsModule, BookItem, MatCheckbox],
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
