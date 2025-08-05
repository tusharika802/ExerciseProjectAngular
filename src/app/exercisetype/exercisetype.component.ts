import { Component, OnInit } from '@angular/core';
import { ExerciseService } from '../exercise.service';
import { ExerciseType } from '../exercisetype';
import { ExerciseName } from '../exercisename';

@Component({
  selector: 'app-exercisetype',
  templateUrl: './exercisetype.component.html',
  styleUrls: ['./exercisetype.component.scss']
})
export class ExercisetypeComponent implements OnInit {
  exerciseTypes: ExerciseType[] = [];
  exerciseNames: ExerciseName[] = [];
  filteredExerciseNames: ExerciseName[] = [];

  selectedStatus: boolean | null = null;

  statusFilterOptions = [
    { text: 'All', value: null },
    { text: 'Active', value: true },
    { text: 'Inactive', value: false }
  ];

  constructor(private service: ExerciseService) {}

  ngOnInit(): void {
    this.loadexerciseTypes();
    this.loadexerciseNames();
  }

  loadexerciseTypes() {
    this.service.getExerciseTypes().subscribe(res => this.exerciseTypes = res);
  }

  loadexerciseNames() {
    this.service.getExerciseNames().subscribe(res => {
      this.exerciseNames = res;
      this.applyStatusFilter();
    });
  }

  applyStatusFilter() {
    if (this.selectedStatus === null) {
      this.filteredExerciseNames = this.exerciseNames;
    } else {
      this.filteredExerciseNames = this.exerciseNames.filter(x => x.isActive === this.selectedStatus);
    }
  }

  onAdd(e: any) {
    const selectedTypeId = e.data.exerciseTypeId;
    const selectedType = this.exerciseTypes.find(type => type.exerciseTypeId === selectedTypeId);

    const newExerciseName: ExerciseName = {
      exerciseNameId: 0,
      exerciseNamee: e.data.exerciseNamee,
      dateAdded: e.data.dateAdded ?? new Date(),
      exerciseCode: e.data.exerciseCode,
      isActive: e.data.isActive ?? true,
      exerciseTypeId: selectedTypeId,
      exerciseTypeName: selectedType?.exerciseTypeName 
    };

    this.service.addExercise(newExerciseName).subscribe({
      next: () => this.loadexerciseNames(),
      error: err => console.error('Add error', err)
    });
  }

  onEdit(e: any) {
    const updated: ExerciseName = { ...e.oldData, ...e.newData };
    this.service.editExercise(updated.exerciseNameId, updated).subscribe({
      next: () => this.loadexerciseNames(),
      error: err => console.error('Edit error', err)
    });
  }

  onDelete(e: any) {
    const id = e.data.exerciseNameId;
    this.service.deleteExercise(id).subscribe({
      next: () => this.loadexerciseNames(),
      error: err => console.error('Delete error', err)
    });
  }
}
