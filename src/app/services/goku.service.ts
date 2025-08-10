import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {CharacterModel} from '../models/character-model';

@Injectable({
  providedIn: 'root'
})
export class GokuService {

  constructor(private http: HttpClient) {
  }

  getMyData() {
    return this.http.get<CharacterModel>("https://dragonball-api.com/api/characters?page=1&limit=100")
  }

  getDetail(id: string) {
    return this.http.get(`https://dragonball-api.com/api/characters/${id}`)
  }

}
