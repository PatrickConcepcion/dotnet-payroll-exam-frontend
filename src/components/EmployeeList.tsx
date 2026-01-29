import { useState, useRef, useEffect } from 'react';
import type { Employee } from '../types/employee';

interface Props {
  employees: Employee[];
  onEdit: (employee: Employee) => void;
  onDelete: (id: number) => void;
  onComputePay: (employee: Employee) => void;
}

function ActionDropdown({ onEdit, onDelete, onComputePay }: {
  onEdit: () => void;
  onDelete: () => void;
  onComputePay: () => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ top: 0, left: 0 });

  useEffect(() => {
    if (isOpen && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setPosition({
        top: rect.bottom + 4,
        left: rect.right - 144, // 144px = w-36 (9rem)
      });
    }
  }, [isOpen]);

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        onClick={() => setIsOpen(!isOpen)}
        className="px-3 py-1 text-xs bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors"
      >
        Actions ▼
      </button>
      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div
            className="fixed w-36 bg-white rounded-md shadow-lg z-50 border border-gray-200"
            style={{ top: position.top, left: Math.max(8, position.left) }}
          >
            <button
              onClick={() => { onComputePay(); setIsOpen(false); }}
              className="w-full px-4 py-2 text-left text-sm text-purple-600 hover:bg-purple-50"
            >
              Compute Pay
            </button>
            <button
              onClick={() => { onEdit(); setIsOpen(false); }}
              className="w-full px-4 py-2 text-left text-sm text-yellow-600 hover:bg-yellow-50"
            >
              Edit
            </button>
            <button
              onClick={() => { onDelete(); setIsOpen(false); }}
              className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50"
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export function EmployeeList({ employees, onEdit, onDelete, onComputePay }: Props) {
  if (employees.length === 0) {
    return (
      <div className="bg-white p-8 rounded-lg shadow-md text-center text-gray-500">
        No employees found. Add one to get started.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px]">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Employee #</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Date of Birth</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Daily Rate</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Schedule</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {employees.map((employee) => (
              <tr key={employee.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-sm font-mono text-gray-900 whitespace-nowrap">
                  {employee.employeeNumber}
                </td>
                <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">
                  {employee.lastName}, {employee.firstName} {employee.middleName || ''}
                </td>
                <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">
                  {employee.dateOfBirth}
                </td>
                <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">
                  {employee.dailyRate.toLocaleString('en-PH', { style: 'currency', currency: 'PHP' })}
                </td>
                <td className="px-4 py-3 text-sm">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    employee.workingDaysPattern === 'MWF'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-green-100 text-green-800'
                  }`}>
                    {employee.workingDaysPattern}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm">
                  {/* Desktop: show buttons */}
                  <div className="hidden md:flex gap-2">
                    <button
                      onClick={() => onComputePay(employee)}
                      className="px-3 py-1 text-xs bg-purple-600 text-white rounded hover:bg-purple-700 transition-colors"
                    >
                      Compute Pay
                    </button>
                    <button
                      onClick={() => onEdit(employee)}
                      className="px-3 py-1 text-xs bg-yellow-500 text-white rounded hover:bg-yellow-600 transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(employee.id)}
                      className="px-3 py-1 text-xs bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                  {/* Mobile: show dropdown */}
                  <div className="md:hidden">
                    <ActionDropdown
                      onEdit={() => onEdit(employee)}
                      onDelete={() => onDelete(employee.id)}
                      onComputePay={() => onComputePay(employee)}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
