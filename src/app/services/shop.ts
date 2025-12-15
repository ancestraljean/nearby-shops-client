import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ShopWithDistance, ShopDetails, GetShopsByLocationParams } from '../models/shop.model';

@Injectable({
  providedIn: 'root',
})
export class ShopService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/v1/shops';

  getShopsByLocation(params: GetShopsByLocationParams): Observable<ShopWithDistance[]> {
    let httpParams = new HttpParams()
      .set('latitude', params.latitude.toString())
      .set('longitude', params.longitude.toString());

    if (params.categoria) {
      httpParams = httpParams.set('categoria', params.categoria);
    }

    return this.http.get<ShopWithDistance[]>(`${this.apiUrl}/nearby`, { params: httpParams });
  }

  getShopDetails(id: string): Observable<ShopDetails> {
    return this.http.get<ShopDetails>(`${this.apiUrl}/${id}`);
  }
}
