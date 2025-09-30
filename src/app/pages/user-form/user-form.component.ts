import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html'
})
export class UserFormComponent implements OnInit {
  form!: FormGroup;
  isEdit = false;
  idToEdit: string | null = null;
  loading = false;

  constructor(private fb: FormBuilder, private userService: UserService, private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      avatar: ['', Validators.required]
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.idToEdit = id;
      this.userService.getUserById(id).subscribe((res: any) => {
        const data = res.data || res;
        this.form.patchValue({
          name: data.name,
          email: data.email,
          phone: data.phone,
          avatar: data.avatar || ''
        });
      });
    }
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const payload = this.form.value;
    this.loading = true;
    if (this.isEdit && this.idToEdit) {
      this.userService.updateUser(this.idToEdit, payload).subscribe(() => {
        alert('Usuario actualizado (respuesta mock).');
        this.loading = false;
        this.router.navigate(['/user', this.idToEdit]);
      }, () => { this.loading = false; alert('Error actualizando'); });
    } else {
      this.userService.createUser(payload).subscribe((res:any) => {
        alert('Usuario creado (respuesta mock).');
        this.loading = false;
        this.router.navigate(['/home']);
      }, () => { this.loading = false; alert('Error creando usuario'); });
    }
  }
}
