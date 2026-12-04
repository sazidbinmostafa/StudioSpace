export interface Studio {
  _id: string;
  title: string;
  category: string;
  hourlyRate: number;
  securityDeposit: number;
  maxCapacity: number;
  location: string;
  address?: string;
  imageUrl: string;
  amenities: string[];
  overview: string;
  owner?: {
    name: string;
    email: string;
  };
}