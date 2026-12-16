import { HTMLInputTypeAttribute } from "react";

export type AutoComplete =
  | "name"
  | "email"
  | "tel"
  | "organization"
  | "address-level2"
  | "postal-code"
  | "off";

export type InputFieldProps = {
  label: string;
  hideLabel?: boolean;
  name: string;
  inputType?: HTMLInputTypeAttribute;
  isTextarea?: boolean;
  autoComplete?: AutoComplete;
  maxLength?: number;
  className?: string;
  placeholder?: string;
  required?: boolean;
  pattern?: string;
};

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
