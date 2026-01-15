
import Chart from 'react-apexcharts';
import type { ApexOptions } from 'apexcharts';

const CircleChart4 = () => {
  const options: ApexOptions = {
    chart: {
      height: 70,
      width: 80,
      type: 'radialBar',
      toolbar: { show: false },
    },
    plotOptions: {
      radialBar: {
        hollow: {
          size: '40%',
        },
        dataLabels: {
          show: true,
          name: {
            show: false,
          },
          value: {
            show: true,
            fontSize: '14px',
            color: '#333',
            offsetY: 5,
            formatter: function () {
              return '700'; // Static text (just like your original JS version)
            },
          },
        },
        track: {
          background: '#f5f5f5',
          strokeWidth: '100%',
        },
      },
    },
    colors: ['#DF1F8F'],
    labels: ['Progress'],
  };

  const series = [70]; // Actual radial fill % value

  return (
    <div id="circle_chart_4">
      <Chart
        options={options}
        series={series}
        type="radialBar"
        height={70}
        width={80}
      />
    </div>
  );
};

export default CircleChart4;
