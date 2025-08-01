import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BookService } from '../../services/book.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-book',
  templateUrl: './add-book.component.html'
})
export class AddBookComponent {
  bookForm: FormGroup = this.fb.group({
    id: ['', [Validators.required, Validators.pattern('^[0-9]+$')]],
    title: ['', Validators.required],
    author: ['', Validators.required],
    yearPublished: ['', [Validators.required, Validators.pattern('^[0-9]{4}$')]],
    price: ['', [Validators.required, Validators.pattern('^[0-9]+(\\.[0-9]{1,2})?$')]]
  });

  constructor(private fb: FormBuilder, private bookService: BookService, private router: Router) {}

  onSubmit() {
    if (this.bookForm.valid) {
      // Convert string values to appropriate types
      const bookToAdd = {
        id: parseInt(this.bookForm.value.id, 10),
        title: this.bookForm.value.title,
        author: this.bookForm.value.author,
        yearPublished: parseInt(this.bookForm.value.yearPublished, 10),
        price: parseFloat(this.bookForm.value.price)
      };
      
      this.bookService.addBook(bookToAdd).subscribe({
        next: () => {
          alert('Book added successfully!');
          this.router.navigate(['/']);
        },
        error: (error) => {
          console.error('Error adding book:', error);
          if (error.status === 400) {
            alert('Invalid book data. Please check your inputs.');
          } else {
            alert('Failed to add book. Please try again.');
          }
        }
      });
    } else {
      // Mark all form controls as touched to trigger validation messages
      Object.keys(this.bookForm.controls).forEach(key => {
        this.bookForm.get(key)?.markAsTouched();
      });
    }
  }
}