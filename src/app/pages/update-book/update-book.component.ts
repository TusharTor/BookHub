import { Component } from '@angular/core';
import { BookService } from '../../services/book.service';
import { Book } from '../../models/book.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-update-book',
  templateUrl: './update-book.component.html',
  styleUrls: ['./update-book.component.css']
})
export class UpdateBookComponent {
  bookId: number = 0;
  bookToUpdate: Book | null = null;
  notFound: boolean = false;

  constructor(private bookService: BookService, private router: Router) {}

  fetchBook() {
    this.bookService.getBookById(this.bookId).subscribe({
      next: (book) => {
        this.bookToUpdate = book;
        this.notFound = false;
      },
      error: () => {
        this.notFound = true;
        this.bookToUpdate = null;
      }
    });
  }

  updateBook() {
    if (this.bookToUpdate) {
      this.bookService.updateBook(this.bookId, this.bookToUpdate).subscribe({
        next: () => {
          alert('Book updated successfully!');
          this.bookToUpdate = null;
          this.bookId = 0;
          this.router.navigate(['/']);
        },
        error: (error) => {
          console.error('Error updating book:', error);
          alert('Failed to update book. Please try again.');
        }
      });
    }
  }
}
