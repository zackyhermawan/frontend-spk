export interface Employee {
  id: number;
  code: string;
  name: string;
  department: string;
  position: string;
  birth_date: string;
  gender: string;
  phone: string;
  status: 'active' | 'inactive';
  created_at?: string;
  updated_at?: string;
}