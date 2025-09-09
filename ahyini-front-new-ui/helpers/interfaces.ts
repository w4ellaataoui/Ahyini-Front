export type Record<K extends keyof any, T> = {
  [P in K]: T;
};

export type Data = Record<string, any>;

export type RegisterFormValues = Data & {
  identifier: string;
  username: string;
  password: string;
  passwordConfirm: string;
  firstName: string;
  lastName: string;
  userType: string;
};
export type EventType = {
  id: number;
  title: string;
  description: string;
  start_at: string;
  end_at: string;
  image: string;
};
export type OfferType = {
  id: number;
  name: string;
  description: any;
  color: string;
  price_dt: string;
  subscribed: boolean;
};
export interface IconProps {
  color?: string;
  height?: string | number;
  width?: string | number;
  strokeColor?: string;
}
