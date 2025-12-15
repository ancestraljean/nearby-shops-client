export interface GeoLocation {
  type: 'Point';
  coordinates: [number, number]; // [longitude, latitude]
}

export enum Category {
  SHOPPING = 'SHOPPING',
  CAFE = 'CAFE',
  PUB = 'PUB'
}

export interface Shop {
  id: string;
  nombre: string;
  descripcion: string;
  categoria: Category;
  ubicacion: GeoLocation;
  createdAt: string;
  updatedAt: string;
}

export interface ShopWithDistance extends Shop {
  distancia: number;
  distanciaKm: number;
}

export interface ShopDetails extends Shop {
  rating: number | null;
}

export interface GetShopsByLocationParams {
  latitude: number;
  longitude: number;
  categoria?: Category;
}
