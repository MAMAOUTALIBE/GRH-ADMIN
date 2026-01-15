import { Component, ViewChild } from '@angular/core';
import { routes } from '../../../shared/routes/routes';
import {
  ApexAxisChartSeries,
  ApexChart,
  ChartComponent,
  ApexDataLabels,
  ApexPlotOptions,
  ApexYAxis,
  ApexLegend,
  ApexStroke,
  ApexXAxis,
  ApexFill,
  ApexTooltip,
  ApexTitleSubtitle,
  ApexGrid,
  ApexResponsive,
  NgApexchartsModule,
} from 'ng-apexcharts';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

export type ChartOptions = {
  series: ApexAxisChartSeries | any;
  chart: ApexChart | any;
  dataLabels: ApexDataLabels | any;
  plotOptions: ApexPlotOptions | any;
  yaxis: ApexYAxis | any;
  xaxis: ApexXAxis | any;
  fill: ApexFill | any;
  tooltip: ApexTooltip | any;
  stroke: ApexStroke | any;
  legend: ApexLegend | any;
  title: ApexTitleSubtitle | any;
  colors: string[] | any;
  subtitle: ApexTitleSubtitle | any;
  grid: ApexGrid | any;
  responsive:ApexResponsive | any;
  labels:ApexDataLabels | any;

};
@Component({
  selector: 'app-employee-dashboard',
  imports: [CommonModule,NgApexchartsModule,RouterLink],
  templateUrl: './employee-dashboard.component.html',
  styleUrl: './employee-dashboard.component.scss'
})
export class EmployeeDashboardComponent {
routes=routes
  date: Date[] | undefined;
@ViewChild('chart') chart!: ChartComponent;
public applicationChart: Partial<ChartOptions>;
public polarChart: Partial<ChartOptions>;
public circleChart: Partial<ChartOptions>;
public circleChart2: Partial<ChartOptions>;
public circleChart3: Partial<ChartOptions>;
public circleChart4: Partial<ChartOptions>;

constructor(){

    this.applicationChart={
      chart: {
        height: 320,
        type: 'donut',
        toolbar: {
          show: false,
        },
      },
      
      colors: ['#282BC3', '#28A745', '#FF6C03', '#DA2100'],
      series: [88, 66, 33, 17],
      labels: ['Total', 'Selected', 'Shortlisted', 'Rejected'],
      legend: {
      show: false // <-- Add this section
    },
      responsive: [{
        breakpoint: 480,
        options: {
          chart: {
            width: 250,
            height: 300,
          },
        }
      }]
    }
    this.polarChart={
    series: [70,85, 70, 40],
    chart: {
    width: 330,
    height:400,
    type: 'polarArea'
    },
    labels: ['Business', 'Design', 'Testing', 'Development'],
    
    fill: {
    opacity: 1,
    colors: ['#28A745', '#327FE6','#FF6C03', '#ECCA00'], 
    },
    stroke: {
    width: 0,
    
    },
    yaxis: {
    show: false
    },
    legend: {
    show: false
    },
    plotOptions: {
    polarArea: {
      rings: {
      strokeWidth: 0
      },
      spokes: {
      strokeWidth: 0
      },
    }
    },
    
    }
  this.circleChart={
    series: [70],
    chart: {
      height: 70,
      width: 80,
      type: 'radialBar',
      toolbar: { show: false }
    },
    plotOptions: {
      radialBar: {
        hollow: {
          size: '40%'
        },
        dataLabels: {
          show: true,
          name: {
            show: false
          },
          value: {
            show: true,
            fontSize: '14px',
            color: '#333',
            offsetY: 5,
            formatter: function (val:any) {
              return 700;
            }
          }
        },
        track: {
          background: '#f5f5f5',
          strokeWidth: '100%'
        }
      }
    },
    colors: ['#10B3A1'],
    labels: ['Progress']
  }
  this.circleChart2={
    series: [70],
    chart: {
      height: 70,
      width: 80,
      type: 'radialBar',
      toolbar: { show: false }
    },
    plotOptions: {
      radialBar: {
        hollow: {
          size: '40%'
        },
        dataLabels: {
          show: true,
          name: {
            show: false
          },
          value: {
            show: true,
            fontSize: '14px',
            color: '#333',
            offsetY: 5,
            formatter: function (val:any) {
              return 30;
            }
          }
        },
        track: {
          background: '#f5f5f5',
          strokeWidth: '100%'
        }
      }
    },
    colors: ['#ECCA00'],
    labels: ['Progress']
  }
  this.circleChart3={
    series: [70],
    chart: {
      height: 70,
      width: 80,
      type: 'radialBar',
      toolbar: { show: false }
    },
    plotOptions: {
      radialBar: {
        hollow: {
          size: '40%'
        },
        dataLabels: {
          show: true,
          name: {
            show: false
          },
          value: {
            show: true,
            fontSize: '14px',
            color: '#333',
            offsetY: 5,
            formatter: function (val:any) {
              return "05";
            }
          }
        },
        track: {
          background: '#f5f5f5',
          strokeWidth: '100%'
        }
      }
    },
    colors: ['#FF6C03'],
    labels: ['Progress']
  }
  this.circleChart4={
    series: [70],
    chart: {
      height: 70,
      width: 80,
      type: 'radialBar',
      toolbar: { show: false }
    },
    plotOptions: {
      radialBar: {
        hollow: {
          size: '40%'
        },
        dataLabels: {
          show: true,
          name: {
            show: false
          },
          value: {
            show: true,
            fontSize: '14px',
            color: '#333',
            offsetY: 5,
            formatter: function (val:any) {
              return 5.8;
            }
          }
        },
        track: {
          background: '#f5f5f5',
          strokeWidth: '100%'
        }
      }
    },
    colors: ['#10B3A1'],
    labels: ['Progress']
  }

}
}
