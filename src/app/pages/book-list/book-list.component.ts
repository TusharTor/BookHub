import { Component, OnInit } from '@angular/core';
import { BookService } from '../../services/book.service';
import { Book } from '../../models/book.model';

@Component({
  selector: 'app-book-list',
  templateUrl: './book-list.component.html'
})
export class BookListComponent implements OnInit {
  books: Book[] = [];

  constructor(private bookService: BookService) {}

  ngOnInit() {
    this.loadBooks();
  }
  
  loadBooks() {
    this.bookService.getBooks().subscribe(data => {
      // Sort books by ID in ascending order
      this.books = data.sort((a, b) => a.id - b.id);
    }, error => {
      console.error('Error loading books:', error);
      alert('Failed to load books. Please try again later.');
    });
  }
}