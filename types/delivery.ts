export interface Delivery {
  title: string;
  date: string;
  location?: string;
  number?: string;
  status: 'Pending' | 'Completed' | 'Failed';
}
