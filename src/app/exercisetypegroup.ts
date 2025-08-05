import { ExerciseOption } from "./exerciseoption";

export interface ExerciseTypeGroup {
  exerciseTypeId: number;
  exerciseTypeName: string;
  exercises: ExerciseOption[];
}
