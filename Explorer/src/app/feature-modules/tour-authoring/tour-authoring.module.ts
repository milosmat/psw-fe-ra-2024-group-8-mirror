import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {TourComponent} from "./tour/tour.component";
import {FormsModule} from "@angular/forms";
import {NgbPagination} from "@ng-bootstrap/ng-bootstrap";
import {FaIconComponent} from "@fortawesome/angular-fontawesome";
import { ClubsComponent } from './club/club.component';


@NgModule({
  declarations: [
    TourComponent,
    ClubsComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    NgbPagination,
    FaIconComponent
  ],
  exports: [
    TourComponent,
    ClubsComponent
  ]
})
export class TourAuthoringModule { }
