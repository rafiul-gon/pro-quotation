export interface PackageItem {
  name: string;
  noContent: number;
  woPrice: number;
  pkgPrice: number;
}

export interface Package {
  id: number;
  name: string;
  tier: string;
  items: PackageItem[];
}

export interface PackageItemWithQty extends PackageItem {
  qty: number;
  total: number;
}

export interface PackageWithQty extends Omit<Package, 'items'> {
  items: PackageItemWithQty[];
  pkgTotal: number;
  hasQty: boolean;
}

export type QuantityMap = Record<number, Record<number, number>>;

export interface ClientInfo {
  name: string;
  company: string;
  email: string;
  phone: string;
}
