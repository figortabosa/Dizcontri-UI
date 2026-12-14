import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LancamentoCadastroComponent } from './lancamentos/lancamento-cadastro/lancamento-cadastro.component';
import { LancametosPesquisaComponent } from './lancamentos/lancametos-pesquisa/lancametos-pesquisa.component';
import { PaginaNaoEncontradaComponent } from './core/pagina-nao-encontrada.component';
import { PessoaCadastroComponent } from './pessoas/pessoa-cadastro/pessoa-cadastro.component';
import { PessoaPesquisaComponent } from './pessoas/pessoa-pesquisa/pessoa-pesquisa.component';
import { AuthGuard } from './seguranca/auth.guard';
import { LoginComponent } from './seguranca/login/login.component';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'pessoa', component: PessoaPesquisaComponent, canActivate: [AuthGuard] },
  { path: 'pessoaCadastro', component: PessoaCadastroComponent, canActivate: [AuthGuard] },
  { path: 'pessoaCadastro/:codigo', component: PessoaCadastroComponent, canActivate: [AuthGuard] },
  { path: 'lancamento', component: LancametosPesquisaComponent, canActivate: [AuthGuard] },
  { path: 'lancamentoCadastro', component: LancamentoCadastroComponent, canActivate: [AuthGuard] },
  { path: 'paginaNaoEncontrada', component: PaginaNaoEncontradaComponent },
  { path: '**', redirectTo: 'paginaNaoEncontrada' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
