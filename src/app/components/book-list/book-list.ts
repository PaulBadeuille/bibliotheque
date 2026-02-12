import { Component, inject } from '@angular/core';
import { Book } from '../../book';
import { FormsModule } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { BookItem } from '../book-item/book-item';
import { MatCheckbox } from '@angular/material/checkbox';
import { BookService } from '../../services/book';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-book-list',
  imports: [FormsModule, BookItem, MatCheckbox, AsyncPipe],
  templateUrl: './book-list.html',
  styleUrl: './book-list.css',
})
export class BookList {
  public showAvailableOnly: boolean = false;
  private snackBar = inject(MatSnackBar);
  private bookService = inject(BookService);

  public books$ = this.bookService.books$;

  public deleteBook(book: Book) {
    this.bookService.deleteBook(book);
    this.snackBar.open('Livre supprimé');
  }
}
