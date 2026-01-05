export interface Destination {
  id: string;
  name: string;
  flag: string;
  code: string;
}

export interface ShipmentData {
  name: string;
  description: string;
  destination: string;
  shippingMethod: 'ocean' | 'air';
  addressId: string | null;
}

export interface Address {
  id: string;
  label: string;
  street: string;
  city: string;
  postalCode: string;
  country: string;
}