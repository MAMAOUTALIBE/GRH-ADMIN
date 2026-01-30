import Chart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";
import { useMemo } from "react";
import type { DashboardSalarySeries } from "./types";

const currencyFormatter = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

type SalaryByUnitBarChartProps = {
  data?: DashboardSalarySeries[];
  loading?: boolean;
};

const SalaryByUnitBarChart = ({ data, loading = false }: SalaryByUnitBarChartProps) => {
  const sanitized = useMemo(() => {
    if (!data?.length) {
      return [];
    }
    return data.map((entry) => ({
      month: entry.month?.trim() || "—",
      received: Number(entry.received ?? 0),
      pending: Number(entry.pending ?? 0),
    }));
  }, [data]);

  const hasValues = sanitized.some((entry) => {
    const received = Number.isFinite(entry.received) ? entry.received : 0;
    const pending = Number.isFinite(entry.pending) ? entry.pending : 0;
    return received !== 0 || pending !== 0;
  });

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center py-5">
        <span className="spinner-border text-muted" role="status" aria-hidden="true" />
      </div>
    );
  }

  if (!sanitized.length || !hasValues) {
    return (
      <div className="text-center text-muted py-5">
        Aucune donnée budgétaire disponible
      </div>
    );
  }

  const options: ApexOptions = {
    chart: {
      type: "bar",
      toolbar: { show: false },
      zoom: { enabled: false },
    },
    plotOptions: {
      bar: {
        columnWidth: "45%",
      },
    },
    colors: ["var(--bs-primary)", "var(--bs-warning)"],
    dataLabels: {
      enabled: false,
    },
    legend: {
      position: "bottom",
    },
    stroke: {
      show: true,
      width: 2,
      colors: ["transparent"],
    },
    xaxis: {
      categories: sanitized.map((entry) => entry.month),
    },
    tooltip: {
      y: {
        formatter: (value: number) => currencyFormatter.format(value),
      },
    },
  };

  const series = [
    {
      name: "Received",
      data: sanitized.map((entry) => entry.received),
    },
    {
      name: "Pending",
      data: sanitized.map((entry) => entry.pending),
    },
  ];

  return <Chart options={options} series={series} type="bar" height={320} />;
};

export default SalaryByUnitBarChart;
