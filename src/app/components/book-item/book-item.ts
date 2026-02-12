import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Book } from '../../book';
import { MatCardModule } from '@angular/material/card';
import { MatChipSet, MatChip } from '@angular/material/chips';
import { MatIcon } from '@angular/material/icon';
import { MatIconButton } from '@angular/material/button';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-book-item',
  imports: [MatCardModule, MatChipSet, MatChip, MatIcon, MatIconButton, CommonModule],
  templateUrl: './book-item.html',
  styleUrl: './book-item.css',
})
export class BookItem {
  @Input() book?: Book;
  @Output() delete = new EventEmitter<Book>();

  public onDelete() {
    this.delete.emit(this.book);
  }
}
