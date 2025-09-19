import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BookService, Book } from './services/book';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit {
  books: Book[] = [];
  newBook: Book = { id: 0, isbn: '', bookName: '', author: '' };

  constructor(private bookService: BookService) {}

  ngOnInit() {
    this.loadBooks();
  }

  loadBooks() {
    this.bookService.getBooks().subscribe({
      next: (data) => this.books = data,
      error: (err) => console.error('Error fetching books:', err)
    });
  }

  addBook() {
    this.bookService.addBook(this.newBook).subscribe({
      next: (book) => {
        this.books.push(book);
        this.newBook = { id: 0, isbn: '', bookName: '', author: '' }; // reset form
      },
      error: (err) => console.error('Error adding book:', err)
    });
  }
}
