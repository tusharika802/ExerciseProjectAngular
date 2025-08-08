import { Component, OnInit } from '@angular/core';
import { ExerciseType } from '../exercisetype';
import { ExerciseName } from '../exercisename';
import {
  ExerciseNameClient,
  ExerciseTypeClient,
  ExerciseTypeDto,
  ExerciseNameDto
} from '../ApiBase';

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

  constructor(
    private exerciseTypeClient: ExerciseTypeClient,
    private exerciseNameClient: ExerciseNameClient
  ) {}

  ngOnInit(): void {
    this.loadexerciseTypes();
    this.loadexerciseNames();
  }

  loadexerciseTypes() {
    this.exerciseTypeClient.getExerciseTypes().subscribe((res: ExerciseTypeDto[]) => {
      this.exerciseTypes = res.map(dto => ({
        exerciseTypeId: dto.exerciseTypeId ?? 0,
        exerciseTypeName: dto.exerciseTypeName ?? '',
      }));
    });
  }

  loadexerciseNames() {
    this.exerciseNameClient.getExerciseNames().subscribe((res: ExerciseNameDto[]) => {
      this.exerciseNames = res.map(dto => ({
        exerciseNameId: dto.exerciseNameId ?? 0,
        exerciseNamee: dto.exerciseNamee ?? '',
        dateAdded: dto.dateAdded ? new Date(dto.dateAdded) : new Date(),
        exerciseCode: dto.exerciseCode ?? '',
        isActive: dto.isActive ?? true,
        exerciseTypeId: dto.exerciseTypeId ?? 0,
        exerciseTypeName: dto.exerciseTypeName ?? ''
      }));
      this.applyStatusFilter();
    });
  }

  applyStatusFilter(): void {
    if (this.selectedStatus === null) {
      this.filteredExerciseNames = [...this.exerciseNames];
    } else {
      this.filteredExerciseNames = this.exerciseNames.filter(
        x => x.isActive === this.selectedStatus
      );
    }
  }
onAdd(e: any): void {
  const selectedTypeId = e.data.exerciseTypeId;
  const selectedType = this.exerciseTypes.find(
    type => type.exerciseTypeId === selectedTypeId
  );

  const newDto = new ExerciseNameDto();
  newDto.exerciseNamee = e.data.exerciseNamee;
  newDto.dateAdded = e.data.dateAdded ?? new Date();
  newDto.exerciseCode = e.data.exerciseCode;
  newDto.isActive = e.data.isActive ?? true;
  newDto.exerciseTypeId = selectedTypeId;
  newDto.exerciseTypeName = selectedType?.exerciseTypeName ?? '';

  this.exerciseNameClient.createExerciseName(newDto).subscribe({
    next: () => this.loadexerciseNames(),
    error: (err: any) => console.error('Add error', err)
  });
}

onEdit(e: any): void {
  const updatedDto = new ExerciseNameDto();
  updatedDto.exerciseNameId = e.oldData.exerciseNameId;
  updatedDto.exerciseNamee = e.newData.exerciseNamee ?? e.oldData.exerciseNamee;
  updatedDto.dateAdded = e.newData.dateAdded ?? e.oldData.dateAdded;
  updatedDto.exerciseCode = e.newData.exerciseCode ?? e.oldData.exerciseCode;
  updatedDto.isActive = e.newData.isActive ?? e.oldData.isActive;
  updatedDto.exerciseTypeId = e.newData.exerciseTypeId ?? e.oldData.exerciseTypeId;
  updatedDto.exerciseTypeName = e.newData.exerciseTypeName ?? e.oldData.exerciseTypeName;

  this.exerciseNameClient.updateExerciseName(updatedDto.exerciseNameId!, updatedDto).subscribe({
    next: () => this.loadexerciseNames(),
    error: (err: any) => console.error('Edit error', err)
  });
}


  onDelete(e: any): void {
    const id = e.data.exerciseNameId;

    this.exerciseNameClient.deleteExerciseName(id).subscribe({
      next: () => this.loadexerciseNames(),
      error: (err: any) => console.error('Delete error', err)
    });
  }
}
//using exerciseservice ::::

// import { Component, OnInit } from '@angular/core';
// import { ExerciseService } from '../exercise.service';
// import { ExerciseType } from '../exercisetype';
// import { ExerciseName } from '../exercisename';

// @Component({
//   selector: 'app-exercisetype',
//   templateUrl: './exercisetype.component.html',
//   styleUrls: ['./exercisetype.component.scss']
// })
// export class ExercisetypeComponent implements OnInit {
//   exerciseTypes: ExerciseType[] = [];
//   exerciseNames: ExerciseName[] = [];
//   filteredExerciseNames: ExerciseName[] = [];

//   selectedStatus: boolean | null = null;

//   statusFilterOptions = [
//     { text: 'All', value: null },
//     { text: 'Active', value: true },
//     { text: 'Inactive', value: false }
//   ];

//   constructor(private service: ExerciseService) {}

//   ngOnInit(): void {
//     this.loadexerciseTypes();
//     this.loadexerciseNames();
//   }

//   loadexerciseTypes() {
//     this.service.getExerciseTypes().subscribe(res => this.exerciseTypes = res);
//   }

//   loadexerciseNames() {
//     this.service.getExerciseNames().subscribe(res => {
//       this.exerciseNames = res;
//       this.applyStatusFilter();
//     });
//   }

//   applyStatusFilter() {
//     if (this.selectedStatus === null) {
//       this.filteredExerciseNames = this.exerciseNames;
//     } else {
//       this.filteredExerciseNames = this.exerciseNames.filter(x => x.isActive === this.selectedStatus);
//     }
//   }

//   onAdd(e: any) {
//     const selectedTypeId = e.data.exerciseTypeId;
//     const selectedType = this.exerciseTypes.find(type => type.exerciseTypeId === selectedTypeId);

//     const newExerciseName: ExerciseName = {
//       exerciseNameId: 0,
//       exerciseNamee: e.data.exerciseNamee,
//       dateAdded: e.data.dateAdded ?? new Date(),
//       exerciseCode: e.data.exerciseCode,
//       isActive: e.data.isActive ?? true,
//       exerciseTypeId: selectedTypeId,
//       exerciseTypeName: selectedType?.exerciseTypeName 
//     };

//     this.service.addExercise(newExerciseName).subscribe({
//       next: () => this.loadexerciseNames(),
//       error: err => console.error('Add error', err)
//     });
//   }

//   onEdit(e: any) {
//     const updated: ExerciseName = { ...e.oldData, ...e.newData };
//     this.service.editExercise(updated.exerciseNameId, updated).subscribe({
//       next: () => this.loadexerciseNames(),
//       error: err => console.error('Edit error', err)
//     });
//   }

//   onDelete(e: any) {
//     const id = e.data.exerciseNameId;
//     this.service.deleteExercise(id).subscribe({
//       next: () => this.loadexerciseNames(),
//       error: err => console.error('Delete error', err)
//     });
//   }
// }


