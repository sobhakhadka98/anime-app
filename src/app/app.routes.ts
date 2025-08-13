import { Routes } from '@angular/router';
import { ApiDataComponent } from './pages/api-data/api-data.component';
import { FeedbackFormComponent } from './pages/feedback-form/feedback-form.component';
import { HomeComponent } from './pages/home/home.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'anime', component: ApiDataComponent },
  { path: 'form', component: FeedbackFormComponent },
  { path: '**', redirectTo: '' } 
];
