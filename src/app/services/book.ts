import { Injectable } from '@angular/core';
import { Book } from '../book';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BookService {
  private booksSubject = new BehaviorSubject<Book[]>([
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
  ]);

  public books$ = this.booksSubject.asObservable();

  public addBook(book: Omit<Book, 'id'>) {
    const current = this.booksSubject.value;
    this.booksSubject.next([...current, { ...book, id: current.length + 1 }]);
  }

  public deleteBook(book: Book) {
    const updated = this.booksSubject.value.filter((b) => b.id !== book.id);
    this.booksSubject.next(updated);
  }
}
