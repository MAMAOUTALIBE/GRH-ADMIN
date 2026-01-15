
import Chart from 'react-apexcharts';
import type { ApexOptions } from 'apexcharts';

const CircleChart2 = () => {
  const options: ApexOptions = {
    chart: {
      height: 70,
      width: 80,
      type: 'radialBar', // Type-safe now
      toolbar: {
        show: false,
      },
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
              return '30'; // Static value as in your original example
            },
          },
        },
        track: {
          background: '#f5f5f5',
          strokeWidth: '100%',
        },
      },
    },
    colors: ['#ECCA00'],
    labels: ['Progress'],
  };

  const series = [70];

  return (
    <Chart
      options={options}
      series={series}
      type="radialBar"
      height={70}
      width={80}
    />
  );
};

export default CircleChart2;
