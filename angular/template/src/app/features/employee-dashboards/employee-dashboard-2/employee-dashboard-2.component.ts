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
  selector: 'app-employee-dashboard-2',
  imports: [CommonModule,NgApexchartsModule,RouterLink],
  templateUrl: './employee-dashboard-2.component.html',
  styleUrl: './employee-dashboard-2.component.scss'
})
export class EmployeeDashboard2Component {
routes=routes
@ViewChild('chart') chart!: ChartComponent;
public salaryChart: Partial<ChartOptions>;
public totalEmployeeChart: Partial<ChartOptions>;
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
    this.totalEmployeeChart={
      chart: {
        height: 365,
        type: 'donut',
        toolbar: {
          show: false,
        }
      },
      colors: ['#478CE9', '#E2359A', '#EECF1A', '#3EB058'],
      series: [88, 66, 33, 17],
      labels: ['Business', 'Development', 'Testing', 'Design'],
      legend: {
      position: 'bottom' // <-- Add this section
    },
      responsive: [{
        breakpoint: 480,
        options: {
          chart: {
            width: 250,
            height: 300,
          },
          legend: {
            position: 'bottom',
          }
        }
      }]
    }
}
}
