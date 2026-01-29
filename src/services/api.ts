import type { Employee, EmployeeFormData, ComputePayRequest, ComputePayResponse } from '../types/employee';

const API_BASE = 'http://localhost:5147/api/employees';

const jsonHeaders = { 'Content-Type': 'application/json' };

export const api = {
  async getAll(): Promise<Employee[]> {
    const res = await fetch(API_BASE);
    if (!res.ok) throw new Error('Failed to fetch employees');
    return res.json();
  },

  async getById(id: number): Promise<Employee> {
    const res = await fetch(`${API_BASE}/${id}`);
    if (!res.ok) throw new Error('Employee not found');
    return res.json();
  },

  async create(data: EmployeeFormData): Promise<Employee> {
    const res = await fetch(API_BASE, {
      method: 'POST',
      headers: jsonHeaders,
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create employee');
    return res.json();
  },

  async update(id: number, data: EmployeeFormData): Promise<Employee> {
    const res = await fetch(`${API_BASE}/${id}`, {
      method: 'PUT',
      headers: jsonHeaders,
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update employee');
    return res.json();
  },

  async delete(id: number): Promise<void> {
    const res = await fetch(`${API_BASE}/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete employee');
  },

  async computePay(id: number, data: ComputePayRequest): Promise<ComputePayResponse> {
    const res = await fetch(`${API_BASE}/${id}/compute`, {
      method: 'POST',
      headers: jsonHeaders,
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to compute pay');
    return res.json();
  },
};
