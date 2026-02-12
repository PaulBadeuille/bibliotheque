import { Component, inject } from '@angular/core';
import { BookList } from './components/book-list/book-list';
import { MatToolbar } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatIconButton } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { BookForm } from './components/book-form/book-form';
import { Book } from './book';

@Component({
  selector: 'app-root',
  imports: [BookList, MatToolbar, MatIconModule, MatIconButton],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private dialog = inject(MatDialog);

  public openAddDialog() {
    const dialogRef = this.dialog.open(BookForm, {
      width: '400px',
    });

    dialogRef.afterClosed().subscribe((book: Book) => {
      if (book) {
        // TODO: Ajouter le livre à la liste
        console.log(book);
      }
    });
  }
}
