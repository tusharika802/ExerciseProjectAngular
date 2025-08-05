import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExercisedisplayComponent } from './exercisedisplay.component';

describe('ExercisedisplayComponent', () => {
  let component: ExercisedisplayComponent;
  let fixture: ComponentFixture<ExercisedisplayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ExercisedisplayComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExercisedisplayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
