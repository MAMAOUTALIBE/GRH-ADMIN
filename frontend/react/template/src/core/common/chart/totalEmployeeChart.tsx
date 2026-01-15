
import Chart from 'react-apexcharts';
import type { ApexOptions } from 'apexcharts';

const TotalEmployeeChart = () => {
  const options: ApexOptions = {
    chart: {
      height: 320,
      type: 'donut',
      toolbar: { show: false },
    },
    colors: ['#478CE9', '#E2359A', '#EECF1A', '#3EB058'],
    labels: ['Business', 'Development', 'Testing', 'Design'],
    legend: {
      position: 'bottom',
    },
    responsive: [
      {
        breakpoint: 480,
        options: {
          chart: {
            width: 250,
            height: 300,
          },
          legend: {
            position: 'bottom',
          },
        },
      },
    ],
  };

  const series = [88, 66, 33, 17];

  return (
    <div id="total-employee-chart">
      <Chart options={options} series={series} type="donut" height={320} />
    </div>
  );
};

export default TotalEmployeeChart;
