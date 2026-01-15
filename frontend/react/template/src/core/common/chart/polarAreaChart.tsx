
import Chart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";

const PolarAreaChart = () => {
  const options: ApexOptions = {
    chart: {
      width: 330,
      height: 400,
      type: "polarArea",
    },
    labels: ["Business", "Design", "Testing", "Development"],
    fill: {
      opacity: 1,
      colors: ["#28A745", "#327FE6", "#FF6C03", "#ECCA00"],
    },
    stroke: {
      width: 0,
    },
    yaxis: {
      show: false,
    },
    legend: {
      show: false,
    },
    plotOptions: {
      polarArea: {
        rings: {
          strokeWidth: 0,
        },
        spokes: {
          strokeWidth: 0,
        },
      },
    },
    theme: {
      monochrome: {
        enabled: true,
        shadeTo: "light",
        shadeIntensity: 0.6,
      },
    },
  };

  const series = [70, 85, 70, 40];

  return (
    <div id="polarchart">
      <Chart options={options} series={series} type="polarArea" width={330} height={400} />
    </div>
  );
};

export default PolarAreaChart;
