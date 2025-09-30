import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { User } from '../../shared/user';

@Component({
  selector: 'app-user-detail',
  templateUrl: './user-detail.component.html'
})
export class UserDetailComponent implements OnInit {
  user?: User;
  loading = false;

  constructor(private route: ActivatedRoute, private userService: UserService, private router: Router) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') || '';
    if (id) this.load(id);
  }

  load(id: string) {
    this.loading = true;
    this.userService.getUserById(id).subscribe((res: any) => {
      this.user = res.data || res;
      this.loading = false;
    }, () => {
      this.loading = false;
      alert('Error cargando usuario');
      this.router.navigate(['/home']);
    });
  }

  deleteUser(id?: string) {
    if (!id) return;
    if (!confirm('¿Confirmas eliminar este usuario?')) return;
    this.userService.deleteUser(id).subscribe(()=> {
      alert('Usuario eliminado (respuesta mock).');
      this.router.navigate(['/home']);
    }, () => alert('Error al eliminar'));
  }
}
