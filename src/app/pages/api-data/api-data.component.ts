import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, JikanAnime } from '../../services/api.service';
import { Observable, catchError, map, of } from 'rxjs';

@Component({
  selector: 'app-api-data',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './api-data.component.html'
})
export class ApiDataComponent {
  private api = inject(ApiService);
  errorMsg = '';

  anime$: Observable<JikanAnime[]> = this.api.getTopAnime().pipe(
    map(res => res.data),
    catchError(err => {
      this.errorMsg = `API error${err?.status ? ` (HTTP ${err.status})` : ''}`;
      return of([] as JikanAnime[]);
    })
  );
}
