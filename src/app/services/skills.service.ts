import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SkillsService {
  private apiUrl = 'http://127.0.0.1:8000/skills'; // endpoint do FastAPI

  constructor(private http: HttpClient) {}

  getSkills(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  addSkill(skill: { name: string }): Observable<any> {
    return this.http.post(this.apiUrl, skill);
  }

  deleteSkill(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
