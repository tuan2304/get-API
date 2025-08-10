import {Component, OnInit} from '@angular/core';
import {MatButton} from "@angular/material/button";
import {GokuService} from '../../services/goku.service';
import {
    MatCard,
    MatCardActions,
    MatCardAvatar,
    MatCardContent,
    MatCardHeader,
    MatCardImage, MatCardSubtitle, MatCardTitle
} from "@angular/material/card";
import {Observable, Subscription} from 'rxjs';
import {ActivatedRoute} from '@angular/router';
import {AsyncPipe} from '@angular/common';

@Component({
  selector: 'app-detail',
  imports: [
    MatButton,
    MatCard,
    MatCardActions,
    MatCardAvatar,
    MatCardContent,
    MatCardHeader,
    MatCardImage,
    MatCardSubtitle,
    MatCardTitle,
    AsyncPipe
  ],
  templateUrl: './detail.component.html',
  styleUrl: './detail.component.scss'
})
export class DetailComponent implements OnInit{

  myDetail$!: Observable<any>;
  myDetail: any;
  subscriptions: Subscription[]= []
  constructor(private GokuService: GokuService,
              private activatedRoute: ActivatedRoute,) {
    const {id} = activatedRoute.snapshot.params;
    this.myDetail$ = this.GokuService.getDetail(id);
  }

  ngOnInit() {
    this.subscriptions.push(
      this.myDetail$.subscribe( (myDetail:any) => {
        if (myDetail.id != undefined) {


          console.log(myDetail)

        }
      })
    );
}
}
