import { Component, OnInit } from '@angular/core';
import { PagedResults } from 'src/app/shared/model/paged-results.model';
import { ClubDTO } from '../model/club.model';
import { TourManagementService } from '../tour-management.service'; 

@Component({
  selector: 'xp-club',
  templateUrl: './club.component.html',
  styleUrls: ['./club.component.css']
})
export class ClubsComponent implements OnInit {

  clubs: ClubDTO[] = [];

  constructor(private service: TourManagementService) { }

  ngOnInit(): void {

    this.getClubs(1, 10);
  }

  getClubs(page: number, pageSize: number): void {
    this.service.getClubs(page, pageSize).subscribe(response => {
      this.clubs = response.results;
    });
  }

  


}
