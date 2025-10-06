import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { Usuario } from './usuario';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  userName: string ;
  password: string ;
  loginError: boolean;
  cadastro: boolean;
  mensagemSucesso: string;
  errors: string[];

  constructor(
    private router: Router,
    private authService: AuthService
  ) { }

  onSubmit() {

    this.authService.tentarLogar(this.userName, this.password)
      .subscribe(
        response => {
          const access_token = JSON.stringify(response);
          localStorage.setItem('access_token', access_token);
          this.loginError = false;
          this.router.navigate(['/home']);
        },
        errorResponse => {
          this.loginError = true;
          this.errors = ['Usuário e/ou senha incorreto(s).'];
        }
      );
  }

  preparaCadastro(event){
    event.preventDefault();
    this.cadastro = true;
  }

  cancelaCadastro(){
    this.cadastro = false;
  }

  cadastrar(){
    const usuario: Usuario = new Usuario();
    usuario.username = this.userName;
    usuario.password = this.password;

    this.authService.salvar(usuario).subscribe(
      response => {
        this.mensagemSucesso = "Cadastro realizado com sucesso! Efetue o login.";
        this.errors = [];
        this.cadastro = false;
        this.userName = '';
        this.password = '';
      },
      errorResponse => {
        this.mensagemSucesso = null;
        this.loginError = true;
        this.errors = errorResponse.error.errors;
      }
    );
  }

}
