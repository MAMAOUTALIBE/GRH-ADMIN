import { useState } from "react";
import Chart from "react-apexcharts";

const CircleChart1 = () => {
  const [circle_chart_1] = useState<any>({
    series: [70],
    options: {
      chart: {
        height: 70,
        width: 80,
        type: "radialBar",
        toolbar: { show: false },
      },
      plotOptions: {
        radialBar: {
          hollow: {
            size: "40%",
          },
          dataLabels: {
            show: true,
            name: {
              show: false,
            },
            value: {
              show: true,
              fontSize: "14px",
              color: "#333",
              offsetY: 5,
              formatter: function () {
                return 700; // or val if you want to display actual series value
              },
            },
          },
          track: {
            background: "#f5f5f5",
            strokeWidth: "100%",
          },
        },
      },
      colors: ["#10B3A1"],
      labels: ["Progress"],
    },
  });
  return (
    <div>
      <Chart
        options={circle_chart_1.options}
        series={circle_chart_1.series}
        type="radialBar"
        height={70}
        width={80}
      />
    </div>
  );
};

export default CircleChart1;
