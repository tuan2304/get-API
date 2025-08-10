import {Component, OnDestroy, OnInit} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {GokuService} from '../../services/goku.service';
import {Observable, Subscription} from 'rxjs';
import {
  MatCard,
  MatCardActions,
  MatCardAvatar,
  MatCardContent, MatCardHeader,
  MatCardImage,
  MatCardSubtitle,
  MatCardTitle
} from '@angular/material/card';
import {MatButton} from '@angular/material/button';
import {Router} from '@angular/router';
import {CharacterModel} from '../../models/character-model';
import {ItemcharacterModel} from '../../models/itemcharacter-model';

@Component({
  selector: 'app-home',
  imports: [
    MatCardActions,
    MatCardContent,
    MatCardSubtitle,
    MatButton,
    MatCardImage,
    MatCardAvatar,
    MatCardTitle,
    MatCardHeader,
    MatCard
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit, OnDestroy {
  myData$!: Observable<CharacterModel>;
  myData: any;
  subscriptions: Subscription[] = [];
  myCharacters: ItemcharacterModel[] = [];
  constructor(private GokuService: GokuService,
  private router: Router) {
    this.getData()
  }



  getData(){
    this.myData$ = this.GokuService.getMyData();

  }

  navigateToDetail(id: number) {
    this.router.navigate(['/detail/', id]);
  }

  ngOnInit() {
    this.subscriptions.push(
      this.myData$.subscribe((data: CharacterModel) => {
        if (data.items.length > 0) {
          this.myData = data.items;
          console.log(this.myData);
        } else {
          this.myData = [];
        }
      })
    );
  }

  ngOnDestroy() {
    this.subscriptions.forEach(s => s.unsubscribe());
  }
}
