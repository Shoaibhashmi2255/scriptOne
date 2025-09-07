import { Routes } from '@angular/router';
import { Sponsor } from './sponsor/sponsor';

export const routes: Routes = [
    { path: 'sponsor', component: Sponsor },
    { path: '', redirectTo: 'sponsor', pathMatch: 'full' } 
];
