export interface User {
  id: string;
  email: string;
  passwordHash: string;
  firstName?: string;
  lastName?: string;
  role: 'customer' | 'admin' | 'merchant';
  createdAt: Date;
  updatedAt: Date;
}

export interface CustomerProfile {
  id: string;
  userId?: string;
  heightCm?: number;
  weightKg?: number;
  chestCm?: number;
  waistCm?: number;
  hipsCm?: number;
  shoulderCm?: number;
  inseamCm?: number;
  footLengthCm?: number;
  gender?: string;
  preferredFit: 'tight' | 'regular' | 'loose';
  createdAt: Date;
  updatedAt: Date;
}
