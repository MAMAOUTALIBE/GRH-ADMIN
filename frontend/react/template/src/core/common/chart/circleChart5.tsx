
import Chart from 'react-apexcharts';
import type { ApexOptions } from 'apexcharts';

const CircleChart5 = () => {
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
          name: { show: false },
          value: {
            show: true,
            fontSize: '14px',
            color: '#333',
            offsetY: 5,
            formatter: () => '700', // Static text as per original
          },
        },
        track: {
          background: '#f5f5f5',
          strokeWidth: '100%',
        },
      },
    },
    colors: ['#28A745'],
    labels: ['Progress'],
  };

  const series = [70];

  return (
    <div id="circle_chart_5">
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

export default CircleChart5;
