import { Component, ViewChild } from '@angular/core';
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
import { routes } from '../../../shared/routes/routes';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';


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
    selector: 'app-dashboard',
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.scss'],
    imports: [NgApexchartsModule,RouterLink,CommonModule]
})
export class DashboardComponent {
routes=routes
  date: Date[] | undefined;
@ViewChild('chart') chart!: ChartComponent;
public salaryChart: Partial<ChartOptions>;
public chartFemale: Partial<ChartOptions>;
public chartMale: Partial<ChartOptions>;
public applicationChart: Partial<ChartOptions>;
public polarChart: Partial<ChartOptions>;
public circleChart: Partial<ChartOptions>;
public circleChart2: Partial<ChartOptions>;
public circleChart3: Partial<ChartOptions>;
public circleChart4: Partial<ChartOptions>;
public circleChart5: Partial<ChartOptions>;
public circleChart6: Partial<ChartOptions>;
public circleChart7: Partial<ChartOptions>;
constructor(){
    this.salaryChart= {
      series: [
        {
          name: 'Received',
          data: [140, 150, 160, 150, 120, 180, 155, 200, 160]
        },
        {
          name: 'Pending',
          data: [80, 90, 90, 90, 70, 130, 110, 140, 110]
        }
      ],
      chart: {
        type: "bar",
        height: 350
      },
      plotOptions: {
        bar: {
          columnWidth: "30%",  // similar to bar.width = 10
          borderRadius: 0
        }
      },
      dataLabels: {
        enabled: false
      },
      legend: {
        show: true
      },
      colors: ['#3E007C', '#FAB33D'],
      xaxis: {
        categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
        title: {
          text: "Month"
        }
      },
    
    };
    this.chartMale={
    series: [60],
    chart: {
      height: 170,
      type: 'radialBar',
      toolbar: { show: false }
    },
    plotOptions: {
      radialBar: {
        hollow: {
          size: '60%'
        },
        dataLabels: {
          show: true,
          name: {
            show: false
          },
          value: {
            show: true,
            fontSize: '20px',
            fontWeight: 600,
            color: '#333',
            offsetY: 5,
            formatter: function (val:any) {
              return val + "%";
            }
          }
        },
        track: {
          background: '#f5f5f5',
          strokeWidth: '100%'
        }
      }
    },
    colors: ['#FF6D00'], // Orange
    labels: ['Progress']
  }
    this.chartFemale={
    series: [40],
    chart: {
      height: 170,
      type: 'radialBar',
      toolbar: { show: false }
    },
    plotOptions: {
      radialBar: {
        hollow: {
          size: '60%'
        },
        dataLabels: {
          show: true,
          name: {
            show: false
          },
          value: {
            show: true,
            fontSize: '20px',
            fontWeight: 600,
            color: '#333',
            offsetY: 5,
            formatter: function (val:any) {
              return val + "%";
            }
          }
        },
        track: {
          background: '#f5f5f5',
          strokeWidth: '100%'
        }
      }
    },
    colors: ['#911891'],
    labels: ['Progress']
  }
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
  this.circleChart5={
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
    colors: ['#DF1F8F'],
    labels: ['Progress']
  }
  this.circleChart6={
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
    colors: ['#28A745'],
    labels: ['Progress']
  }
  this.circleChart7={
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
    colors: ['#DA2100'],
    labels: ['Progress']
  }
}
}

