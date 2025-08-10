import { Component } from '@angular/core';
import {MatButton} from "@angular/material/button";
import {
    MatCard,
    MatCardActions,
    MatCardAvatar,
    MatCardContent,
    MatCardHeader,
    MatCardImage, MatCardSubtitle, MatCardTitle
} from "@angular/material/card";
import {Observable} from 'rxjs';
import {Router} from '@angular/router';
import {CharacterModel} from '../../models/character-model';
import {GokuService} from '../../services/goku.service';
import {AsyncPipe} from '@angular/common';
@Component({
  selector: 'app-card',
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
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss'
})
export class CardComponent {
  myData$! : Observable<CharacterModel>;

  constructor(private GokuService : GokuService, private router : Router) {

    this.myData$ = this.GokuService.getMyData();

  }
  navigateToDetail(id: number) {
    this.router.navigate(['/detail/', id]);
  }
}
