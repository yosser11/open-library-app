import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  standalone:true,
  selector: 'app-search-bar',
  templateUrl: './search-bar.html',
  styleUrls: ['./search-bar.css'],
  imports:[FormsModule]
})
export class SearchBar {

  title: string = '';
  year!: number;

  @Output() searchTitle = new EventEmitter<string>();
  @Output() searchYear = new EventEmitter<number>();

  onSearchTitle() {
    this.searchTitle.emit(this.title);
  }

  onSearchYear() {
    this.searchYear.emit(this.year);
  }
}
