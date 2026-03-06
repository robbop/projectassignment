import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CheckweatherwarningpagePage } from './checkweatherwarningpage.page';

describe('CheckweatherwarningpagePage', () => {
  let component: CheckweatherwarningpagePage;
  let fixture: ComponentFixture<CheckweatherwarningpagePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CheckweatherwarningpagePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
