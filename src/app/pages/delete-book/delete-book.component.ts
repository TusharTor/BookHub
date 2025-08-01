import { Component } from '@angular/core';
import { BookService } from '../../services/book.service';
import { Router } from '@angular/router';
import { Book } from '../../models/book.model';

@Component({
  selector: 'app-delete-book',
  templateUrl: './delete-book.component.html',
  styleUrls: ['./delete-book.component.css']
})
export class DeleteBookComponent {
  bookId: number = 0;
  book: Book | null = null;
  notFound: boolean = false;
  confirmDelete: boolean = false;

  constructor(private bookService: BookService, private router: Router) {}

  fetchBook() {
    this.bookService.getBookById(this.bookId).subscribe({
      next: (book) => {
        this.book = book;
        this.notFound = false;
        this.confirmDelete = true;
      },
      error: () => {
        this.notFound = true;
        this.book = null;
        this.confirmDelete = false;
      }
    });
  }

  deleteBook() {
    this.bookService.deleteBook(this.bookId).subscribe({
      next: () => {
        alert('Book deleted successfully!');
        this.bookId = 0;
        this.notFound = false;
        this.confirmDelete = false;
        this.book = null;
        this.router.navigate(['/']);
      },
      error: (error) => {
        console.error('Error deleting book:', error);
        alert('Failed to delete book. Please try again.');
      }
    });
  }
}
