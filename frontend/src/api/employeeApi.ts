import { Employee } from '../types/employee';

const baseURL = '/api';

export const employeeApi = {
  getAllEmployees: async (headers?: Record<string, string>): Promise<Employee[]> => {
    const response = await fetch(`${baseURL}/employees`, {
      headers: headers,
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  },

  getEmployeeById: async (id: number, headers?: Record<string, string>): Promise<Employee> => {
    const response = await fetch(`${baseURL}/employees/${id}`, {
      headers: headers,
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  },

  createEmployee: async (employee: Omit<Employee, 'id'>, headers?: Record<string, string>): Promise<Employee> => {
    const response = await fetch(`${baseURL}/employees`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
      body: JSON.stringify(employee),
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  },

  updateEmployee: async (id: number, employee: Employee, headers?: Record<string, string>): Promise<Employee> => {
    const response = await fetch(`${baseURL}/employees/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
      body: JSON.stringify(employee),
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  },

  deleteEmployee: async (id: number, headers?: Record<string, string>): Promise<void> => {
    const response = await fetch(`${baseURL}/employees/${id}`, {
      method: 'DELETE',
      headers: headers,
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
  },
};
