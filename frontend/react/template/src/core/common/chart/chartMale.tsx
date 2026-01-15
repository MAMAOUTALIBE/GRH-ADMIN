
import Chart from 'react-apexcharts';
import type { ApexOptions } from 'apexcharts';

const ChartMale = () => {
  const options: ApexOptions = {
    chart: {
      height: 170,
      type: 'radialBar',
      toolbar: { show: false },
    },
    plotOptions: {
      radialBar: {
        hollow: {
          size: '60%',
        },
        dataLabels: {
          show: true,
          name: { show: false },
          value: {
            show: true,
            fontSize: '20px',
            fontWeight: 600,
            color: '#333',
            offsetY: 5,
            formatter: (val: number) => `${val}%`,
          },
        },
        track: {
          background: '#f5f5f5',
          strokeWidth: '100%',
        },
      },
    },
    colors: ['#FF6D00'], // Orange
    labels: ['Progress'],
  };

  const series = [60];

  return (
    <div id="chart_male">
      <Chart options={options} series={series} type="radialBar" height={170} />
    </div>
  );
};

export default ChartMale;
