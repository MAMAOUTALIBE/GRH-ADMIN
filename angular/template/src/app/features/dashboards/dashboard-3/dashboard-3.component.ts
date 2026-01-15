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
import { SideBarService } from '../../../shared/side-bar/side-bar.service';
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
  selector: 'app-dashboard-3',
  imports: [NgApexchartsModule,RouterLink],
  templateUrl: './dashboard-3.component.html',
  styleUrl: './dashboard-3.component.scss'
})
export class Dashboard3Component {
  routes=routes
  @ViewChild('chart') chart!: ChartComponent;
public pieChart: Partial<ChartOptions>;
public lineChart: Partial<ChartOptions>;
constructor(private sideBar:SideBarService){
  this.pieChart={
    series: [20, 50, 20, 20, 10, 30],
    chart: {
      width: 380,
      type: 'pie',
    },
    labels: ['Html', 'React JS', 'Design', 'Testing', 'PHP', 'Android', 'Node JS'],
    colors: ['#AB47BC', '#03C95A', '#FF6C03', '#DF1F8F', '#0DCAF0', '#FFC107', '#AB47BC'],
    legend: {
      show: false
    },
    stroke: {
      width: 0
    },
    dataLabels: {
      enabled: false
    },
    plotOptions: {
      pie: {
        expandOnClick: false
      }
    },
    responsive: [{
      breakpoint: 480,
      options: {
        chart: {
          width: 200
        }
      }
    }]
  };
  this.lineChart={
      chart: {
        type: 'line',
        height: 310,
        toolbar: {
        show: false 
       }
      },
      series: [{
        name: 'Avg. Salary',
        data: [0, 150, 250, 200, 210, 200, 250, 310, 260, 310, 200,240]
      }, {
        name: 'Max. Salary',
         data: [0, 50, 100, 150, 140, 300, 150, 280, 310, 420, 350, 250] 
      }],
      xaxis: {
        categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
      },
      tooltip: {
        y: {
          formatter: function (val:any) {
            return val + "%";
          }
        },
      },
      dataLabels: {
        enabled: false
      },
      grid: {
        yaxis: {
          lines: {
            show: true
          }
        },
      }, 
      yaxis: {
        labels: {
          offsetX: -15
        },
      },
      // grid: {
      //   padding: {
      //     left: -8,
      //   },
      // },
      // markers: {
      //   size: 0,
      //    colors: ['#03C95A', '#FD3995'],
      //   strokeColors: '#fff',
      //   strokeWidth: 1,
      //   hover: {
      //     size: 7
      //   }
      // },
      colors: ['#03C95A', '#FD3995'], // Color for the lines
      legend: {
        show: false,
      }
    }
}
toggleSubMenu(): void {
  this.sideBar.triggerCollapseSubMenus();
}
ngOnInit():void{
  const bodys=document.body;
  bodys.classList.add('dashboard-vertical');
}
ngOnDestroy():void{
  const bodys=document.body;
  bodys.classList.remove('dashboard-vertical');
}
}
