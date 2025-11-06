export type RecurrencyDef = {
  type: "daily" | "weekly" | "monthly" | "yearly" | null;
  weeklyUncheckDays: Array<boolean>; // Days of week after task is automatically unchecked
  monthlyDueDay: number; // Task due day of month;
  monthlyUncheckDay: number; // Task uncheck day of month;
  yearlyDueMonth: number; // Task due month of year;
  yearlyUncheckMonth: number; // Task uncheck month of year;
  yearlyDueMonthDay: number; // Task due day of month;
  yearlyUncheckMonthDay: number; // Task uncheck day of month;
};
