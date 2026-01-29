import { useState, useEffect } from 'react';
import type { Employee, EmployeeFormData } from './types/employee';
import { api } from './services/api';
import { EmployeeForm } from './components/EmployeeForm';
import { EmployeeList } from './components/EmployeeList';
import { ComputePayModal } from './components/ComputePayModal';

function App() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [computePayEmployee, setComputePayEmployee] = useState<Employee | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const data = await api.getAll();
      setEmployees(data);
      setError('');
    } catch (err) {
      setError('Failed to load employees. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleCreate = async (data: EmployeeFormData) => {
    try {
      await api.create(data);
      setShowForm(false);
      fetchEmployees();
    } catch (err) {
      setError('Failed to create employee');
    }
  };

  const handleUpdate = async (data: EmployeeFormData) => {
    if (!editingEmployee) return;
    try {
      await api.update(editingEmployee.id, data);
      setEditingEmployee(null);
      fetchEmployees();
    } catch (err) {
      setError('Failed to update employee');
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this employee?')) return;
    try {
      await api.delete(id);
      fetchEmployees();
    } catch (err) {
      setError('Failed to delete employee');
    }
  };

  const handleEdit = (employee: Employee) => {
    setEditingEmployee(employee);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingEmployee(null);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-6xl mx-auto py-8 px-4">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Payroll Management System</h1>
          <p className="text-gray-600 mt-1">Manage employees and compute payroll</p>
        </header>

        {error && (
          <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            {error}
            <button onClick={() => setError('')} className="ml-4 text-red-900 font-bold">×</button>
          </div>
        )}

        <button
          onClick={() => setShowForm(true)}
          className="mb-6 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          + Add Employee
        </button>

        {loading ? (
          <div className="text-center py-8 text-gray-500">Loading employees...</div>
        ) : (
          <EmployeeList
            employees={employees}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onComputePay={setComputePayEmployee}
          />
        )}

        {/* Modals */}
        {showForm && (
          <EmployeeForm
            onSubmit={handleCreate}
            onClose={handleCloseForm}
          />
        )}

        {editingEmployee && (
          <EmployeeForm
            employee={editingEmployee}
            onSubmit={handleUpdate}
            onClose={handleCloseForm}
          />
        )}

        {computePayEmployee && (
          <ComputePayModal
            employee={computePayEmployee}
            onClose={() => setComputePayEmployee(null)}
          />
        )}
      </div>
    </div>
  );
}

export default App;
