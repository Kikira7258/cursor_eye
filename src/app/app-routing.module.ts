import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SettingsComponent } from './views/settings/settings.component';
import { LoginComponent } from './views/auth/login/login.component';
import { SignUpComponent } from './views/auth/sign-up/sign-up.component';

const routes: Routes = [
  // { path : '', redirectTo: '/login', pathMatch: 'full' },
  { path : 'settings', component: SettingsComponent},
  { path : 'login', component: LoginComponent},
  { path : 'sign-up', component: SignUpComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
