import { Routes } from '@angular/router';
import { ShopSearch } from './components/shop-search/shop-search';
import { ShopDetails } from './components/shop-details/shop-details';

export const routes: Routes = [
  { path: '', component: ShopSearch },
  { path: 'shop/:id', component: ShopDetails },
  { path: '**', redirectTo: '' }
];
