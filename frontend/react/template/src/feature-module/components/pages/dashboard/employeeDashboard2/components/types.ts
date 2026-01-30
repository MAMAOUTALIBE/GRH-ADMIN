export type DashboardKpiSet = {
  employeesCount?: number | null;
  companiesCount?: number | null;
  leavesCount?: number | null;
  salaryTotal?: number | null;
};

export type DashboardEmployeeDepartment = {
  label?: string | null;
  value?: number | null;
};

export type DashboardSalarySeries = {
  month?: string | null;
  received?: number | null;
  pending?: number | null;
};

export type DashboardTeamLead = {
  id?: number;
  name?: string | null;
  teamName?: string | null;
  employeesCount?: number | null;
  avatarUrl?: string | null;
};

export type DashboardActivity = {
  id?: string | number;
  type?: string | null;
  message?: string | null;
  createdAt?: string | null;
  actorName?: string | null;
  actorAvatarUrl?: string | null;
};

export type DashboardLeave = {
  id?: number | string;
  employeeName?: string | null;
  employeeAvatarUrl?: string | null;
  from?: string | null;
  to?: string | null;
  status?: string | null;
};

export type DashboardPayload = {
  kpis?: DashboardKpiSet;
  employeesByDepartment?: DashboardEmployeeDepartment[];
  salaryByUnitMonthly?: DashboardSalarySeries[];
  teamLeads?: DashboardTeamLead[];
  recentActivities?: DashboardActivity[];
  upcomingLeaves?: DashboardLeave[];
};
