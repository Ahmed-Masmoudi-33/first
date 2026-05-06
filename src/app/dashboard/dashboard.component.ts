import { Component } from '@angular/core';
import { MemberComponent } from '../member/member.component';
import { MemberService } from 'src/Services/member.service';
import { EvtService } from 'src/Services/evt.service';
import { ChartDataset, ChartOptions } from 'chart.js';
import { count } from 'rxjs';
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  NBmembers: number = 0; // This should be dynamically set based on your data source
  NBevents: number = 0; 
  NBTools: number = 0; 
  NBteacher: number = 0;
  NBstudent: number = 0;

  // line-chart.component.ts
// more code
  chartData: ChartDataset[] = [
    {
      // ⤵️ Add these
      label: '$ in millions',
      data: [ 1551, 1688, 1800, 1895, 2124, 2124 ]
    }
  ];
  chartLabels: string[] = ['A','B','C','D','E','F'];
  chartOptions: ChartOptions = {};

  //PIE chart

  chartDataPie: ChartDataset[] = [
    {

      data: []
    }
  ];
  chartLabelsPie: string[] = ['Teacher','Student'];

  //Doughnut chart
  chartDataDoughnut: ChartDataset[] = [
    {
      label: '$ in millions',
      data: []
    }
  ];
  chartLabelsdoughnut: string[] = [];


  //line member 
    chartDataMembers: ChartDataset[] = [
    {

      data: []
    }
  ];
  chartLabelsMembers: string[] = []

  constructor(private MS:MemberService,private Es:EvtService, ) {
    this.MS.GetAllMembers().subscribe(response => {
      this.NBmembers = response.length;
      this.NBteacher = response.filter(member => member.type == 'teacher').length;
      this.NBstudent = response.filter(member => member.type == 'student').length;
      this.chartDataPie = [{
        data: [this.NBteacher, this.NBstudent]
      }];
      const names = [...new Set(response.map(m => m.name))];  //[... new Set()] pour extraire les noms uniques
      this.chartLabelsMembers = names;
      
      // Count events per member by getting the length of each member's tab_event array
      const eventCounts = response.map(m => m.tab_event ? m.tab_event.length : 0);
      console.log('Event counts per member:', eventCounts);
      this.chartDataMembers = [{
        data: eventCounts
      }];
    });
    


    this.Es.GetAllEvents().subscribe(response => {
      this.NBevents = response.length;
      const Lieux=[...new Set(response.map(e=>e.Lieu))];  //[... new Set()] pour extraire les lieux uniques
      this.chartLabelsdoughnut = Lieux;
      const count1 = Lieux.map(e=>response.filter(ev=>ev.Lieu===e).length); // compter le nombre d'événements par lieu

      this.chartDataDoughnut = [{
        data: count1 // compter le nombre d'événements par lieu
      }];
    });
  }
}
