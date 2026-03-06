import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExamplepagePage } from './examplepage.page';

describe('ExamplepagePage', () => {
  let component: ExamplepagePage;
  let fixture: ComponentFixture<ExamplepagePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ExamplepagePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
