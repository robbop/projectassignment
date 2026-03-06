import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExercisepagePage } from './exercisepage.page';

describe('ExercisepagePage', () => {
  let component: ExercisepagePage;
  let fixture: ComponentFixture<ExercisepagePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ExercisepagePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
