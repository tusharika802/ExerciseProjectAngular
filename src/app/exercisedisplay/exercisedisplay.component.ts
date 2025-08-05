import { Component, OnInit } from '@angular/core';
import { ExerciseTypeGroup } from '../exercisetypegroup';
import { ExerciseOption } from '../exerciseoption';
import { ExerciseService } from '../exercise.service';
import { SelectedExercise } from '../selectedexercise';


@Component({
  selector: 'app-exercisedisplay',
  templateUrl: './exercisedisplay.component.html',
  styleUrls: ['./exercisedisplay.component.scss']
})
export class ExercisedisplayComponent implements OnInit {
  groupedExercises: ExerciseTypeGroup[] = [];
  allExercises: ExerciseOption[] = [];
  selectedExerciseIds: number[] = [];

  constructor(private exerciseService: ExerciseService) {}

ngOnInit(): void {
  this.exerciseService.getGroupedExercises().subscribe(data => {
    this.groupedExercises = data;
//  flattening grouped data coming from backend
    this.allExercises = this.groupedExercises.flatMap(group => 
      group.exercises.map(ex => ({
        ...ex,
        group: group.exerciseTypeName 
      }))
    );
  });
}

  onTagBoxValueChanged(event: any): void {
    this.selectedExerciseIds = event.value;
    console.log('Selected:', this.selectedExerciseDisplayText);
  }

   get selectedExerciseDisplayText(): string {
    return this.selectedExerciseIds
      .map(id => {
        const ex = this.allExercises.find(e => e.exerciseNameId === id);
        return ex ? `${ex.exerciseCode}-${ex.exerciseNamee}` : '';
      })
      .filter(Boolean)
      .join(', ');
  }



saveSelectedExercises(): void {
  if (this.selectedExerciseIds.length === 0) {
    alert('Please select at least one exercise.');
    return;
  }

  const selectedExercises: SelectedExercise[] = this.selectedExerciseIds.map(id => {
    const selected = this.allExercises.find(e => e.exerciseNameId === id);
    return {
      exerciseNameId: selected?.exerciseNameId || 0,
      exerciseNamee: selected?.exerciseNamee || '',
      exerciseCode: selected?.exerciseCode || 0,
      exerciseTypeId: selected?.exerciseTypeId || 0,
      exerciseTypeName: selected?.exerciseNamee || ''
    };
  });

  selectedExercises.forEach(dto => {
    this.exerciseService.saveSelectedExercise(dto).subscribe({
      next: (res) => {
        console.log('Saved:', res);
      },
      error: (err) => {
        console.error('Error saving:', err);
      }
    });
  });
}

}