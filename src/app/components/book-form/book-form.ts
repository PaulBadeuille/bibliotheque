import { Component, inject } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef, MatDialogContent, MatDialogActions } from '@angular/material/dialog';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { Book } from '../../book';
import { MatButton } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-book-form',
  imports: [
    MatFormField,
    FormsModule,
    MatLabel,
    MatDialogContent,
    MatDialogActions,
    MatButton,
    MatInputModule,
    ReactiveFormsModule,
  ],
  templateUrl: './book-form.html',
  styleUrl: './book-form.css',
})
export class BookForm {
  constructor(private dialogRef: MatDialogRef<BookForm>) {}

  private fb = inject(FormBuilder);
  public myForm = this.fb.group({
    title: ['', Validators.required],
    author: [''],
    year: [new Date().getFullYear()],
  });

  public book: Omit<Book, 'id'> = {
    //On enlève (Omit) l'id car il sera automatiquement calculé lors de l'ajout
    title: '',
    author: '',
    category: 'Roman',
    year: -1,
    available: true,
  };

  public onSubmit() {
    if (this.myForm.valid) {
      this.book = {
        ...this.book,
        title: this.myForm.value.title || '',
        author: this.myForm.value.author || '',
        year: this.myForm.value.year || new Date().getFullYear(),
      };
      this.dialogRef.close(this.book);
    } else {
      this.myForm.markAllAsTouched();
    }
  }

  public onCancel() {
    this.dialogRef.close();
  }
}
