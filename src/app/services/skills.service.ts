import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class SkillsService {
  private apiUrl = 'http://127.0.0.1:8000/skills'

  constructor(private http: HttpClient) {}

  // 🔹 list Skills
  getSkills(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // 🔹 add Skill
  addSkill(data: { name: string; level: string }): Observable<any> {
    return this.http.post<any>(this.apiUrl, data);
  }

  // 🔹 delete Skill
  deleteSkill(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}