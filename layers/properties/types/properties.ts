export interface PropertiesResponse {
  data: Property[];
  total: number;
  cursor: string;
  prices: Prices;
  perPage: number;
}

export interface Property {
  id: string;
  name: string;
  imgUrl: string;
  description: string;
  rating: number;
  slug: string;
  situation: Situation;
  h1: string;
  seo: string;
  featured: boolean;
  contactName: string;
  contactPhone: string;
  status: PropertyStatus;
  commissionSale: number | string;
  commissionRent: number;
  commissionPresale: number;
  enlister: string;
  currency: Currency;
  price: number;
  bathrooms: number;
  rooms: number;
  land: number;
  construction: number;
  propertyType: PropertyType;
  location: {
    address: string;

  };
  estimatedDelivery: string;
  contractType: ContractType;
  amenities: [];
  mainPropertyName: string;
  mainPropertyId: string;
}

export enum ContractType {
  Renta = 'Renta',
  Venta = 'Venta',
}

export enum Currency {
  MXN = 'MXN',
}

export enum PropertyType {
  Casa = 'Casa',
  Departamento = 'Departamento',
  Terreno = 'Terreno',
  Desarrollo = 'Desarrollo',
  Oficina = 'Oficina',
  Bodega = 'Bodega',
  Local = 'Local',
  Edificio = 'Edificio',
  Hotel = 'Hotel',
  Penthouse = 'Penthouse',
}

export enum Situation {
  Rentada = 'Rentada',
  Vendida = 'Vendida',
}

export enum PropertyStatus {
  Inactivo = 'Inactivo',
  Activo = 'Activo',
}

export interface Prices {
  minPrice: number;
  maxPrice: number;
}

export interface PropertiesQuery {
  name?: string;
  cursor?: string | false;
  perPage?: number | false;
  propertyType?: PropertyType;
  sale?: boolean | false;
  rent?: boolean | false;
  presale?: boolean | false;
  residential?: string | false;
  zone?: string;
  rooms?: string | false;
  minPrice?: number | false;
  maxPrice?: number | false;
  amenities?: string[];
}

export interface PropertiesPagination {
  total: number;
  perPage: number;
  cursor: string;
}
