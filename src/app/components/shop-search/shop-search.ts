import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ShopService } from '../../services/shop';
import { ShopWithDistance, Category } from '../../models/shop.model';

@Component({
  selector: 'app-shop-search',
  imports: [CommonModule, FormsModule],
  templateUrl: './shop-search.html',
  styleUrl: './shop-search.scss',
})
export class ShopSearch {
  private shopService = inject(ShopService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  latitude: number = 40.4168; // Madrid por defecto
  longitude: number = -3.7038;
  selectedCategory: string = '';

  shops: ShopWithDistance[] = [];
  loading: boolean = false;
  error: string = '';

  categories = Object.values(Category);

  searchShops(): void {
    console.log('searchShops called');
    if (!this.latitude || !this.longitude) {
      this.error = 'Por favor ingresa latitud y longitud válidas';
      return;
    }

    this.loading = true;
    this.error = '';

    const params: any = {
      latitude: this.latitude,
      longitude: this.longitude
    };

    if (this.selectedCategory) {
      params.categoria = this.selectedCategory as Category;
    }

    console.log('Calling service with params:', params);

    this.shopService.getShopsByLocation(params).subscribe({
      next: (data) => {
        console.log('Data received:', data);
        this.shops = data;
        this.loading = false;
        console.log('After setting:', { shops: this.shops, loading: this.loading, length: this.shops.length });
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error occurred:', err);
        this.error = 'Error al buscar comercios: ' + (err.error?.message || err.message);
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  viewShopDetails(shopId: string): void {
    this.router.navigate(['/shop', shopId]);
  }

  useCurrentLocation(): void {
    if (navigator.geolocation) {
      this.loading = true;
      this.cdr.detectChanges();
      navigator.geolocation.getCurrentPosition(
        (position) => {
          this.latitude = position.coords.latitude;
          this.longitude = position.coords.longitude;
          this.loading = false;
          this.cdr.detectChanges();
          this.searchShops();
        },
        (error) => {
          this.error = 'No se pudo obtener tu ubicación: ' + error.message;
          this.loading = false;
          this.cdr.detectChanges();
        }
      );
    } else {
      this.error = 'Geolocalización no soportada por tu navegador';
    }
  }
}
