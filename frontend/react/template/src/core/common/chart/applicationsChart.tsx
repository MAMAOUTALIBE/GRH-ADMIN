
import Chart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";

const ApplicationsChart = () => {
  const options: ApexOptions = {
    chart: {
      height: 320,
      type: "donut",
      toolbar: { show: false },
    },
    colors: ["#282BC3", "#28A745", "#FF6C03", "#DA2100"],
    labels: ["Total", "Selected", "Shortlisted", "Rejected"],
    legend: {
      show: false,
    },
    responsive: [
      {
        breakpoint: 480,
        options: {
          chart: {
            width: 250,
            height: 300,
          },
        },
      },
    ],
  };

  const series = [88, 66, 33, 17];

  return (
    <div id="applications_chart">
      <Chart options={options} series={series} type="donut" height={320} />
    </div>
  );
};

export default ApplicationsChart;
