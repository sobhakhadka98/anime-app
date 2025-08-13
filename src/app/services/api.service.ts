import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface JikanAnime {
  mal_id: number;
  title: string;
  type?: string;
  episodes?: number;
  score?: number;
  images?: { jpg?: { image_url: string } };
}
interface JikanList<T> { data: T[]; }

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private base = 'https://api.jikan.moe/v4';

  getTopAnime(page = 1): Observable<JikanList<JikanAnime>> {
    return this.http.get<JikanList<JikanAnime>>(`${this.base}/top/anime?page=${page}`);
  }
}
