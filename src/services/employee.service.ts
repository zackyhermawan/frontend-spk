import api from '../api/axios';
import type { Employee } from '../interfaces/Employee';

export const employeeService = {
  /**
   * Mengambil semua data karyawan dengan filter & pagination
   * Mengarah ke EmployeeController::index
   */
  async getAll(page=1, filters: {
    search?: string;
    status?: string;
  }) {
    const response = await api.get('/employees', { params: { page, ...filters } });
    return response.data;
  },

  /**
   * Mengambil daftar karyawan yang statusnya 'active' saja
   * Mengarah ke EmployeeController::active
   */
  async getActive(){
    const response = await api.get('/employees/active');
    return response.data;
  },

  /**
   * Mengambil detail karyawan berdasarkan ID
   */
  async findById(id: number) {
    const response = await api.get<Employee>(`/employees/${id}`);
    return response.data;
  },

  /**
   * Menambah karyawan baru
   */
  async store(data: {
    code: string;
    name: string;
    birth_date: string;
    gender: string;
    phone: string;
    status: 'active' | 'inactive';
  }) {
    const response = await api.post<Employee>('/employees', data);
    return response.data;
  },

  /**
   * Update data karyawan
   */
  async update(id: number, data: {
    name: string;
    code: string;
    birth_date: string;
    gender: string;
    phone: string;
    status: 'active' | 'inactive';
  }) {
    const response = await api.put<Employee>(`/employees/${id}`, data);
    return response.data;
  },

  /**
   * Menghapus karyawan
   */
  async delete(id: number) {
    await api.delete(`/employees/${id}`);
  }
};