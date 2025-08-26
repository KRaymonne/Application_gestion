export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  position: string;
  department: string;
  email: string;
  phone: string;
  hireDate: string;
  salary: number;
  status: 'active' | 'inactive';
}

export interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  company: string;
  email: string;
  phone: string;
  address: string;
  type: 'client' | 'supplier';
  notes: string;
}

export interface Equipment {
  id: string;
  name: string;
  type: string;
  status: 'available' | 'in-use' | 'maintenance' | 'retired';
  location: string;
  purchaseDate: string;
  value: number;
  assignedTo?: string;
}

export interface Vehicle {
  id: string;
  brand: string;
  model: string;
  licensePlate: string;
  type: 'car' | 'truck' | 'van';
  year: number;
  mileage: number;
  status: 'available' | 'in-use' | 'maintenance';
  assignedTo?: string;
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  price: number;
  validFrom: string;
  validTo: string;
  category: string;
  status: 'active' | 'expired' | 'draft';
}

export interface Business {
  id: string;
  name: string;
  client: string;
  status: 'prospect' | 'negotiation' | 'won' | 'lost';
  value: number;
  startDate: string;
  expectedCloseDate: string;
  progress: number;
}

export interface Alert {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  priority: 'low' | 'medium' | 'high';
  type: 'deadline' | 'payment' | 'maintenance' | 'contract';
  status: 'pending' | 'completed';
}

export interface Invoice {
  id: string;
  clientName: string;
  amount: number;
  status: 'draft' | 'sent' | 'paid' | 'overdue';
  issueDate: string;
  dueDate: string;
  items: InvoiceItem[];
}

export interface InvoiceItem {
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface BankAccount {
  id: string;
  name: string;
  accountNumber: string;
  balance: number;
  type: 'checking' | 'savings' | 'business';
  transactions: Transaction[];
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: 'debit' | 'credit';
  category: string;
}

export interface CashRegister {
  id: string;
  name: string;
  location: string;
  balance: number;
  transactions: CashTransaction[];
}

export interface CashTransaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: 'in' | 'out';
}

export interface Tax {
  id: string;
  name: string;
  type: 'VAT' | 'corporate' | 'payroll';
  rate: number;
  dueDate: string;
  amount: number;
  status: 'pending' | 'paid';
}