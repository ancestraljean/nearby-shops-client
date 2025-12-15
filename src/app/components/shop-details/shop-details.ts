import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ShopService } from '../../services/shop';
import { ShopDetails as ShopDetailsModel } from '../../models/shop.model';

@Component({
  selector: 'app-shop-details',
  imports: [CommonModule],
  templateUrl: './shop-details.html',
  styleUrl: './shop-details.scss',
})
export class ShopDetails implements OnInit {
  private shopService = inject(ShopService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  shop: ShopDetailsModel | null = null;
  loading: boolean = true;
  error: string = '';

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadShopDetails(id);
    } else {
      this.error = 'ID de comercio no válido';
      this.loading = false;
    }
  }

  loadShopDetails(id: string): void {
    this.loading = true;
    this.error = '';

    this.shopService.getShopDetails(id).subscribe({
      next: (data) => {
        this.shop = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error al cargar los detalles: ' + (err.error?.message || err.message);
        this.loading = false;
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/']);
  }

  getRatingStars(): string[] {
    if (!this.shop?.rating) {
      return [];
    }
    const fullStars = Math.floor(this.shop.rating);
    const hasHalfStar = this.shop.rating % 1 >= 0.5;
    const stars: string[] = [];

    for (let i = 0; i < fullStars; i++) {
      stars.push('★');
    }
    if (hasHalfStar) {
      stars.push('½');
    }
    while (stars.length < 5) {
      stars.push('☆');
    }
    return stars;
  }
}
