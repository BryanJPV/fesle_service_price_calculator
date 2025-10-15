export interface Task {
  id: number;
  title: string;
  checked: boolean;
  price: number;
  description: string;
}
export interface ServiceDetail {
  id: number;
  name: string;
  slug_name: string;
  description: string;
  tasks: Array<Task>;
  icon: string;
  general_price: number;
}
