export type Address = {
  street: string;
  district: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
  lat: number;
  lng: number;
};

export type StockistLocation = {
  id: string;
  storeName: string;
  storeType: string;
  address: Address;
};
