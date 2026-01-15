
import Chart from 'react-apexcharts';
import type { ApexOptions } from 'apexcharts';

const CircleChart3 = () => {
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
              return '05'; // Static display value as in original
            },
          },
        },
        track: {
          background: '#f5f5f5',
          strokeWidth: '100%',
        },
      },
    },
    colors: ['#FF6C03'],
    labels: ['Progress'],
  };

  const series = [70]; // This controls the actual radial progress

  return (
    <div id="circle_chart_3">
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

export default CircleChart3;
