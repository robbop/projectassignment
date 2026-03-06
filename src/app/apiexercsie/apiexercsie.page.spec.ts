import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ApiexercsiePage } from './apiexercsie.page';

describe('ApiexercsiePage', () => {
  let component: ApiexercsiePage;
  let fixture: ComponentFixture<ApiexercsiePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ApiexercsiePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
