import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ExercisetypeComponent } from './exercisetype/exercisetype.component';
import { ExercisedisplayComponent } from './exercisedisplay/exercisedisplay.component';

const routes: Routes = [
  { path: 'exercisetype', component: ExercisetypeComponent },
    { path: 'exercisedisplay', component: ExercisedisplayComponent }

];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
