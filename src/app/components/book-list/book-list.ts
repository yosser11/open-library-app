import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { RouterModule } from '@angular/router';
import { BookService } from '../../services/book.service';
import { Book } from '../../models/book.model';

@Component({
  standalone: true,       
  selector: 'app-book-list',
  templateUrl: './book-list.html',
  styleUrls: ['./book-list.css'],
  imports: [CommonModule, RouterModule] 
})
export class BookListComponent implements OnInit {

  booksList: Book[] = [];

  constructor(private bookService: BookService) {}

  ngOnInit(): void {
    this.bookService.getBooksList().subscribe(data => {
      this.booksList = data.works; // works contient la liste des livres
    });
  }

  showDetails(book: Book) {
    // ici tu peux utiliser le router pour naviguer vers book-details
    // par exemple via RouterLink dans le HTML, ou en injectant Router
  }
}

