import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SearchService } from '../../services/user-search.service';
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent {
  searchService = inject(SearchService);
  searchInput = '';

  onSearchChange(value: string) {
    this.searchInput = value;
    this.searchService.setSearchTerm(value);
  }
}
