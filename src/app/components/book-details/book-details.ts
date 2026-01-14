import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';        
import { BookService } from '../../services/book.service';
import { Book } from '../../models/book.model';

@Component({
  standalone: true,                                
  selector: 'app-book-details',
  templateUrl: './book-details.html',
  styleUrls: ['./book-details.css'],
  imports: [CommonModule]                          
})
export class BookDetailsComponent implements OnInit {

  bookId!: string;
  book: Book | undefined;

  constructor(
    private route: ActivatedRoute,
    private bookService: BookService
  ) {}

  ngOnInit(): void {
    this.bookId = this.route.snapshot.paramMap.get('id')!;
    this.bookService.getBookById(this.bookId).subscribe(data => {
      console.log(data);
      this.book = data;
    });
  }
}
