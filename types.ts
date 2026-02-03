
export interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  beds: number;
  baths: number;
  sqft: number;
  image: string;
  type: 'Villa' | 'Apartment' | 'House';
  featured?: boolean;
}

export interface Web3State {
  isConnected: boolean;
  address: string | null;
  balance: number;
  tokenName: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}
