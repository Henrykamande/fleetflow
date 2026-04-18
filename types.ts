
export type View = 'Dashboard' | 'Vehicles' | 'Trips' | 'Expenses' | 'Services' | 'Subscription' | 'Users';

export enum UserRole {
  Admin = 'Admin',
  Manager = 'Manager',
  Driver = 'Driver',
  Accountant = 'Accountant',
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl: string;
}

export enum VehicleStatus {
  Active = 'Active',
  HiredOut = 'Hired Out',
  UnderMaintenance = 'Under Maintenance',
}

export interface Vehicle {
  id: string;
  registrationNumber: string;
  type: string;
  odometer: number;
  status: VehicleStatus;
  assignedDriverId: string;
}

export enum PaymentStatus {
  Paid = 'Paid',
  Pending = 'Pending',
}

export interface Trip {
  id: string;
  vehicleId: string;
  date: string;
  description: string;
  mileage: number;
  amount: number;
  customerName: string;
  paymentStatus: PaymentStatus;
}

export enum ExpenseCategory {
  Fuel = 'Fuel',
  Maintenance = 'Maintenance',
  Cleaning = 'Cleaning',
  Insurance = 'Insurance',
  Miscellaneous = 'Miscellaneous',
}

export interface Expense {
  id: string;
  vehicleId: string;
  userId: string;
  date: string;
  description: string;
  category: ExpenseCategory;
  cost: number;
}

export interface Service {
    id: string;
    vehicleId: string;
    date: string;
    mileage: number;
    description: string;
    cost: number;
    notes: string;
    nextServiceDue: string;
}

export interface Subscription {
  plan: string;
  totalVehiclesAllowed: number;
  paidVehicles: number;
  nextRenewalDate: string;
  status: 'Active' | 'Inactive';
}

export interface Payment {
  id: string;
  date: string;
  amount: number;
  transactionId: string;
  status: 'Completed' | 'Failed';
}
