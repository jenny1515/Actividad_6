import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';
import { User } from '../../shared/user';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit {
  users: User[] = [];
  page = 1;
  loading = false;
  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.load(this.page);
  }

  load(page: number = 1) {
    this.loading = true;
    this.userService.getUsers(page).subscribe((res: any) => {
      this.users = res.data || res.results || [];
      this.loading = false;
    }, () => this.loading = false);
  }

  next() {
    this.page++;
    this.load(this.page);
  }

  prev() {
    if (this.page > 1) {
      this.page--;
      this.load(this.page);
    }
  }

  deleteUser(id?: string) {
    if (!id) return;
    if (!confirm('¿Confirmas eliminar este usuario?')) return;
    this.userService.deleteUser(id).subscribe(() => {
      alert('Usuario eliminado (respuesta mock).');
      this.load(this.page);
    }, () => alert('Error eliminando usuario.'));
  }
}
