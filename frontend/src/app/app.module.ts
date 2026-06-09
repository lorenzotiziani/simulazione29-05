import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CurrencyPipe } from '@angular/common';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './utils/auth.interceptor';
import { HomeComponent } from './pages/home/home.component';
import {IfAuthenticatedDirective} from './utils/if-authenthicated.directive'
import {logoutInterceptor} from "./utils/logout.interceptor";
import {BaseChartDirective, provideCharts, withDefaultRegisterables} from 'ng2-charts';
import {RouterModule} from "@angular/router";
import { LandingComponent } from './pages/landing/landing.component';
import { NavbarComponent } from './pages/navbar/navbar.component';
import { ConsegneDetailsComponent } from './pages/consegne-details/consegne-details.component';
import { ClientiComponent } from './pages/clienti/clienti.component';
import { ConsegneComponent } from './pages/consegne/consegne.component';
import { ClienteDetailsComponent } from './pages/cliente-details/cliente-details.component';
import { ClienteFormComponent } from './pages/cliente-form/cliente-form.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    RegisterComponent,
    HomeComponent,
    IfAuthenticatedDirective,
    LandingComponent,
    NavbarComponent,
    ConsegneDetailsComponent,
    ClientiComponent,
    ConsegneComponent,
    ClienteDetailsComponent,
    ClienteFormComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    BaseChartDirective,
    RouterModule
  ],
  providers: [
    CurrencyPipe,
    provideCharts(withDefaultRegisterables()),
    provideHttpClient(
      withInterceptors([authInterceptor, logoutInterceptor]),
    )
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
