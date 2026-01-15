
import Chart from 'react-apexcharts';
import type { ApexOptions } from 'apexcharts';

const TotalSalaryChart = () => {
  const options: ApexOptions = {
    chart: {
      type: 'bar',
      height: 300,
      toolbar: { show: false },
    },
    plotOptions: {
      bar: {
        columnWidth: '20%',
      },
    },
    colors: ['#3E007C', '#FAB33D'],
    dataLabels: {
      enabled: false,
    },
    legend: {
      show: true,
    },
    xaxis: {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
    },
    tooltip: {
      y: {
        formatter: (val: number) => `$${val}`,
      },
    },
  };

  const series = [
    {
      name: 'Received',
      data: [140, 150, 160, 150, 120, 180, 155, 200, 160],
    },
    {
      name: 'Pending',
      data: [80, 90, 90, 90, 70, 130, 110, 140, 110],
    },
  ];

  return (
    <div id="salary-chart">
      <Chart options={options} series={series} type="bar" height={300} />
    </div>
  );
};

export default TotalSalaryChart;
