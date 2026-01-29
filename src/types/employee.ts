export type WorkingDaysPattern = 'MWF' | 'TTHS';

export interface Employee {
  id: number;
  employeeNumber: string;
  lastName: string;
  firstName: string;
  middleName?: string;
  dateOfBirth: string;
  dailyRate: number;
  workingDaysPattern: WorkingDaysPattern;
}

export interface EmployeeFormData {
  lastName: string;
  firstName: string;
  middleName?: string;
  dateOfBirth: string;
  dailyRate: number;
  workingDaysPattern: WorkingDaysPattern;
}

export interface ComputePayRequest {
  startDate: string;
  endDate: string;
}

export interface ComputePayResponse {
  workingDays: number;
  workingDaysPay: number;
  hasBirthdayBonus: boolean;
  birthdayBonus: number;
  totalPay: number;
}
