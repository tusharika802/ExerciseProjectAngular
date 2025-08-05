import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent {
  exerciseTypeButtonOptions: any;
  exerciseDisplayButtonOptions: any;

  constructor(private router: Router) {
    this.exerciseTypeButtonOptions = {
      text: 'Exercise Type',
      type: 'default',
      stylingMode: 'contained',
      onClick: () => this.navigate('exercisetype')
    };

    this.exerciseDisplayButtonOptions = {
      text: 'Exercise Display',
      type: 'default',
      stylingMode: 'contained',
      onClick: () => this.navigate('exercisedisplay')
    };
  }

  navigate(path: string) {
    this.router.navigate([path]);
  }
}
