import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ExerciseType } from './exercisetype';
import { ExerciseName } from './exercisename';
import { ExerciseTypeGroup } from './exercisetypegroup';
import { SelectedExercise } from './selectedexercise';

      

@Injectable({
  providedIn: 'root'
})
export class ExerciseService {
  private baseUrl = 'https://localhost:7010/api';

  constructor(private http: HttpClient) {}
//  getAllExerciseNames(): Observable<ExerciseName[]> {
//     return this.http.get<ExerciseName[]>(this.baseUrl);
//  }
 saveSelectedExercise(dto: SelectedExercise) {
  return this.http.post('https://localhost:7010/api/SelectedExercise', dto);
}

getGroupedExercises() {
  return this.http.get<ExerciseTypeGroup[]>('https://localhost:7010/api/ExerciseName/grouped');
}

  getExerciseTypes(): Observable<ExerciseType[]> {
    return this.http.get<ExerciseType[]>(`${this.baseUrl}/ExerciseType`);
  }

  getExerciseNames(): Observable<ExerciseName[]> {
    return this.http.get<ExerciseName[]>(`${this.baseUrl}/ExerciseName`);
  }

  getExerciseNameById(id: number): Observable<ExerciseName> {
    return this.http.get<ExerciseName>(`${this.baseUrl}/ExerciseName/${id}`);
  }

  addExercise(data: ExerciseName): Observable<ExerciseName> {
    return this.http.post<ExerciseName>(`${this.baseUrl}/ExerciseName`, data);
  }

  editExercise(id: number, data: ExerciseName): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/ExerciseName/${id}`, data);
  }

  deleteExercise(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/ExerciseName/${id}`);
  }
}
