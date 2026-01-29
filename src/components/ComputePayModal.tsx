import { useState } from 'react';
import type { Employee, ComputePayResponse } from '../types/employee';
import { api } from '../services/api';

interface Props {
  employee: Employee;
  onClose: () => void;
}

export function ComputePayModal({ employee, onClose }: Props) {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [result, setResult] = useState<ComputePayResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCompute = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await api.computePay(employee.id, { startDate, endDate });
      setResult(response);
    } catch (err) {
      setError('Failed to compute pay. Please check the dates.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
        <h2 className="text-xl font-semibold mb-4">Compute Pay</h2>
        <p className="text-sm text-gray-600 mb-4">
          Employee: <span className="font-medium">{employee.firstName} {employee.lastName}</span>
          <br />
          Daily Rate: <span className="font-medium">
            {employee.dailyRate.toLocaleString('en-PH', { style: 'currency', currency: 'PHP' })}
          </span>
        </p>

        <form onSubmit={handleCompute} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
            <input
              type="date"
              required
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
            <input
              type="date"
              required
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {error && <p className="text-red-600 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors disabled:opacity-50"
          >
            {loading ? 'Computing...' : 'Compute'}
          </button>
        </form>

        {result && (
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <h3 className="font-semibold mb-3">Pay Breakdown</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Working Days:</span>
                <span className="font-medium">{result.workingDays} days</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Working Days Pay:</span>
                <span className="font-medium">
                  {result.workingDaysPay.toLocaleString('en-PH', { style: 'currency', currency: 'PHP' })}
                </span>
              </div>
              {result.hasBirthdayBonus && (
                <div className="flex justify-between text-green-600">
                  <span>Birthday Bonus:</span>
                  <span className="font-medium">
                    +{result.birthdayBonus.toLocaleString('en-PH', { style: 'currency', currency: 'PHP' })}
                  </span>
                </div>
              )}
              <hr className="my-2" />
              <div className="flex justify-between text-lg font-bold">
                <span>Total Pay:</span>
                <span className="text-purple-600">
                  {result.totalPay.toLocaleString('en-PH', { style: 'currency', currency: 'PHP' })}
                </span>
              </div>
            </div>
          </div>
        )}

        <button
          onClick={onClose}
          className="w-full mt-4 px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  );
}
