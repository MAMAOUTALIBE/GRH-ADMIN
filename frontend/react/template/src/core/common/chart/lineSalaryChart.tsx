
import Chart from 'react-apexcharts';
import type { ApexOptions } from 'apexcharts';

const LineSalaryChart = () => {
  const options: ApexOptions = {
    chart: {
      type: 'line',
      height: 310,
      toolbar: {
        show: false,
      },
    },
    colors: ['#03C95A', '#FD3995'], // Line colors
    markers: {
      size: 0,
      colors: ['#03C95A', '#FD3995'],
      strokeColors: '#fff',
      strokeWidth: 1,
      hover: {
        size: 7,
      },
    },
    tooltip: {
      y: {
        formatter: (val: number) => `${val}%`,
      },
    },
    dataLabels: {
      enabled: false,
    },
    xaxis: {
      categories: [
        'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
        'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
      ],
    },
    yaxis: {
      labels: {
        offsetX: -15,
      },
    },
    grid: {
      yaxis: {
        lines: { show: true },
      },
      padding: {
        left: -8,
      },
    },
    legend: {
      show: false,
    },
  };

  const series = [
    {
      name: 'Avg. Salary',
      data: [0, 150, 250, 200, 210, 200, 250, 310, 260, 310, 200, 240],
    },
    {
      name: 'Max. Salary',
      data: [0, 50, 100, 150, 140, 300, 150, 280, 310, 420, 350, 250],
    },
  ];

  return (
    <div id="line_chart">
      <Chart options={options} series={series} type="line" height={310} />
    </div>
  );
};

export default LineSalaryChart;
