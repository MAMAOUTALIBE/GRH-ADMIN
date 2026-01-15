
import Chart from 'react-apexcharts';
import type { ApexOptions } from 'apexcharts';

const PieChartSkills = () => {
  const options: ApexOptions = {
    chart: {
      width: 380,
      type: 'pie',
    },
    labels: ['Html', 'React JS', 'Design', 'Testing', 'PHP', 'Android', 'Node JS'],
    colors: ['#AB47BC', '#03C95A', '#FF6C03', '#DF1F8F', '#0DCAF0', '#FFC107', '#AB47BC'],
    legend: {
      show: false,
    },
    stroke: {
      width: 0,
    },
    dataLabels: {
      enabled: false,
    },
    plotOptions: {
      pie: {
        expandOnClick: false,
      },
    },
    responsive: [
      {
        breakpoint: 480,
        options: {
          chart: {
            width: 200,
          },
        },
      },
    ],
  };

  const series = [20, 50, 20, 20, 10, 30]; // Only 6 values!

  return (
    <div id="piechart">
      <Chart options={options} series={series} type="pie" width={380} />
    </div>
  );
};

export default PieChartSkills;
