import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { Cart } from './models';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly cartSubject = new BehaviorSubject<Cart | null>(null);
  readonly cart$ = this.cartSubject.asObservable();

  constructor(private readonly http: HttpClient) {}

  loadCart(): Observable<Cart> {
    return this.http.get<Cart>(`${environment.apiBaseUrl}/cart`).pipe(
      tap((cart) => this.cartSubject.next(cart))
    );
  }

  addItem(oilId: string, quantity: number): Observable<Cart> {
    return this.http.post<Cart>(`${environment.apiBaseUrl}/cart/items`, { oilId, quantity }).pipe(
      tap((cart) => this.cartSubject.next(cart))
    );
  }

  updateItem(itemId: string, quantity: number): Observable<Cart> {
    return this.http.patch<Cart>(`${environment.apiBaseUrl}/cart/items/${itemId}`, { quantity }).pipe(
      tap((cart) => this.cartSubject.next(cart))
    );
  }

  removeItem(itemId: string): Observable<Cart> {
    return this.http.delete<Cart>(`${environment.apiBaseUrl}/cart/items/${itemId}`).pipe(
      tap((cart) => this.cartSubject.next(cart))
    );
  }
}

