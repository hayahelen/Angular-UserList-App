import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SearchService } from '../../services/user-search.service';
import { User, UsersService } from '../../services/user.service';
@Component({
  selector: 'app-users-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './users-list.component.html',
  styleUrls: ['./users-list.component.scss'],
})
export class UsersListComponent implements OnInit {
  users: User[] = [];
  filteredUsers: User[] = [];
  searchInput = '';
  loading = false;
  error: string | null = null;

  // pagination
  page = 1;
  limit = 10;
  total = 0;
  get totalPages() {
    return Math.max(1, Math.ceil(this.filteredUsers.length / this.limit));
  }

  constructor(
    private usersService: UsersService,
    private searchService: SearchService
  ) {}

  ngOnInit(): void {
    this.fetchAllUsers();
    this.searchService.searchTerm.subscribe((term) => {
      this.applySearch(term);
    });
  }
  applySearch(term: string) {
    const value = term.trim().toLowerCase();
    if (!value) {
      this.filteredUsers = [...this.users];
    } else {
      this.filteredUsers = this.users.filter(
        (u) =>
          u.id.toString() === value ||
          u.firstName.toLowerCase().includes(value) ||
          u.lastName.toLowerCase().includes(value)
      );
    }
    this.page = 1; // reset pagination
  }

  fetchAllUsers() {
    this.loading = true;
    this.error = null;

    // Fetch all users (dummyjson supports max 100 users)
    this.usersService.getUsers(100, 0).subscribe({
      next: (resp) => {
        this.users = resp.users;
        this.filteredUsers = [...this.users];
        this.total = this.filteredUsers.length;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.error = 'Failed to load users.';
        this.loading = false;
      },
    });
  }

  onSearchChange(value: string) {
    this.searchInput = value;
    const term = value.trim().toLowerCase();
    if (!term) {
      this.filteredUsers = [...this.users];
    } else {
      this.filteredUsers = this.users.filter(
        (u) =>
          u.id.toString() === term ||
          u.firstName.toLowerCase().includes(term) ||
          u.lastName.toLowerCase().includes(term)
      );
    }
    this.page = 1;
  }

  get paginatedUsers() {
    const start = (this.page - 1) * this.limit;
    return this.filteredUsers.slice(start, start + this.limit);
  }

  prev() {
    if (this.page > 1) this.page--;
  }
  next() {
    if (this.page < this.totalPages) this.page++;
  }
  goTo(p: number) {
    if (p >= 1 && p <= this.totalPages) this.page = p;
  }

  trackById(index: number, item: User) {
    return item.id;
  }
}
