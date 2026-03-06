import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CurrencycheckerpagePage } from './currencycheckerpage.page';

describe('CurrencycheckerpagePage', () => {
  let component: CurrencycheckerpagePage;
  let fixture: ComponentFixture<CurrencycheckerpagePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CurrencycheckerpagePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
