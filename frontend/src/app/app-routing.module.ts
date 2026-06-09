import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { HomeComponent } from './pages/home/home.component';
import { authGuard } from './utils/auth.guard';
import { LandingComponent } from './pages/landing/landing.component';
import { ConsegneDetailsComponent } from './pages/consegne-details/consegne-details.component';
import { ClientiComponent } from './pages/clienti/clienti.component';
import { ConsegneComponent } from './pages/consegne/consegne.component';
import { ClienteDetailsComponent } from './pages/cliente-details/cliente-details.component';
import { ClienteFormComponent } from './pages/cliente-form/cliente-form.component';


const routes: Routes = [
  {
    path: 'login',
    component:LoginComponent,
  },
  {
    path: 'register',
    component:RegisterComponent,
  },
  {
    path:'home',
    component:HomeComponent,
    canActivate:[authGuard]
  },
  {
    path:'',
    component:LandingComponent,
  },
  {
    path: 'consegne',
    component: ConsegneComponent,
  },
  {
    path: 'consegne/:id',
    component: ConsegneDetailsComponent,
  },
  {
    path: 'clienti',
    component: ClientiComponent,
  },
  {
    path: 'clienti/:id',
    component: ClienteDetailsComponent,
  },
  {
    path: 'clienti/:id/modifica',
    component: ClienteFormComponent
  }
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
