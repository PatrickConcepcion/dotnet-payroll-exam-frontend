import { useState, useEffect } from 'react';
import type { Employee, EmployeeFormData, WorkingDaysPattern } from '../types/employee';

interface Props {
  employee?: Employee | null;
  onSubmit: (data: EmployeeFormData) => void;
  onClose: () => void;
}

export function EmployeeForm({ employee, onSubmit, onClose }: Props) {
  const [formData, setFormData] = useState<EmployeeFormData>({
    lastName: '',
    firstName: '',
    middleName: '',
    dateOfBirth: '',
    dailyRate: 0,
    workingDaysPattern: 'MWF',
  });

  useEffect(() => {
    if (employee) {
      setFormData({
        lastName: employee.lastName,
        firstName: employee.firstName,
        middleName: employee.middleName || '',
        dateOfBirth: employee.dateOfBirth,
        dailyRate: employee.dailyRate,
        workingDaysPattern: employee.workingDaysPattern,
      });
    } else {
      setFormData({
        lastName: '',
        firstName: '',
        middleName: '',
        dateOfBirth: '',
        dailyRate: 0,
        workingDaysPattern: 'MWF',
      });
    }
  }, [employee]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <form onSubmit={handleSubmit} className="p-6">
          <h2 className="text-xl font-semibold mb-4">
            {employee ? 'Edit Employee' : 'Add New Employee'}
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Last Name <span className="text-red-500">*</span></label>
              <input
                type="text"
                required
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">First Name <span className="text-red-500">*</span></label>
              <input
                type="text"
                required
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Middle Name</label>
              <input
                type="text"
                value={formData.middleName}
                onChange={(e) => setFormData({ ...formData, middleName: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth <span className="text-red-500">*</span></label>
              <input
                type="date"
                required
                value={formData.dateOfBirth}
                onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Daily Rate <span className="text-red-500">*</span></label>
                <input
                  type="number"
                  required
                  min="0.01"
                  step="0.01"
                  value={formData.dailyRate}
                  onChange={(e) => setFormData({ ...formData, dailyRate: parseFloat(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Working Days <span className="text-red-500">*</span></label>
                <select
                  value={formData.workingDaysPattern}
                  onChange={(e) => setFormData({ ...formData, workingDaysPattern: e.target.value as WorkingDaysPattern })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="MWF">Mon, Wed, Fri (MWF)</option>
                  <option value="TTHS">Tue, Thu, Sat (TTHS)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              {employee ? 'Update' : 'Create'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
