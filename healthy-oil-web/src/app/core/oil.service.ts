import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Oil } from './models';

@Injectable({ providedIn: 'root' })
export class OilService {
  constructor(private readonly http: HttpClient) {}

  listOils(): Observable<Oil[]> {
    return this.http.get<Oil[]>(`${environment.apiBaseUrl}/oils`);
  }

  getOil(slug: string): Observable<Oil> {
    return this.http.get<Oil>(`${environment.apiBaseUrl}/oils/${slug}`);
  }
}

