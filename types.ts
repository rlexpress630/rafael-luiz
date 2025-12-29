
export enum DeliveryStatus {
  AWAITING = 'Aguardando',
  IN_ROUTE = 'Em Rota',
  DELIVERED = 'Entregue'
}

export interface Company {
  id: string;
  name: string;
  cnpj: string;
}

export interface Delivery {
  id: string;
  companyId: string;
  address: string;
  recipient: string;
  status: DeliveryStatus;
  pickupPhoto?: string;
  deliveryPhoto?: string;
  pickupTime?: Date;
  deliveryTime?: Date;
  pickupNotes?: string;
  deliveryNotes?: string;
  scheduledDate?: Date; // Added for scheduling
  createdAt: Date;
  lat?: number;
  lng?: number;
}

export interface OptimizedRoute {
  order: string[];
  estimatedTime: string;
  distance: string;
  explanation: string;
}

export interface User {
  id: string;
  role: 'ADM' | 'DRIVER';
  name: string;
}

export interface ReportData {
  totalDeliveries: number;
  deliveredCount: number;
  inRouteCount: number;
  awaitingCount: number;
}

export interface Notification {
  id: string;
  message: string;
  type: 'INFO' | 'SUCCESS' | 'WARNING';
}
