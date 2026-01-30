import Chart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";
import { useMemo } from "react";
import type { DashboardEmployeeDepartment } from "./types";

type EmployeesDonutChartProps = {
  data?: DashboardEmployeeDepartment[];
  loading?: boolean;
};

const EmployeesDonutChart = ({ data, loading = false }: EmployeesDonutChartProps) => {
  const sanitized = useMemo(() => {
    if (!data?.length) {
      return [];
    }
    return data
      .map((entry) => ({
        label: entry.label?.trim() || "—",
        value: Number(entry.value ?? 0),
      }))
      .filter((entry) => Number.isFinite(entry.value) && entry.value > 0);
  }, [data]);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center py-5">
        <span className="spinner-border text-muted" role="status" aria-hidden="true" />
      </div>
    );
  }

  if (!sanitized.length) {
    return (
      <div className="text-center text-muted py-5">
        Aucune donnée répertoriée
      </div>
    );
  }

  const options: ApexOptions = {
    chart: {
      type: "donut",
      toolbar: { show: false },
    },
    labels: sanitized.map((entry) => entry.label),
    legend: {
      position: "bottom",
    },
    colors: [
      "var(--bs-primary)",
      "var(--bs-success)",
      "var(--bs-warning)",
      "var(--bs-info)",
      "var(--bs-danger)",
    ],
    responsive: [
      {
        breakpoint: 768,
        options: {
          chart: {
            width: 320,
            height: 320,
          },
          legend: {
            position: "bottom",
          },
        },
      },
    ],
  };

  const series = sanitized.map((entry) => entry.value);

  return <Chart options={options} series={series} type="donut" height={320} />;
};

export default EmployeesDonutChart;
