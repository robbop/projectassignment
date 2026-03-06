import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CheckweatherdetailpagePage } from './checkweatherdetailpage.page';

describe('CheckweatherdetailpagePage', () => {
  let component: CheckweatherdetailpagePage;
  let fixture: ComponentFixture<CheckweatherdetailpagePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CheckweatherdetailpagePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
