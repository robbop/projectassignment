import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CurrencyHistoriesPagePage } from './currency-histories-page.page';

describe('CurrencyHistoriesPagePage', () => {
  let component: CurrencyHistoriesPagePage;
  let fixture: ComponentFixture<CurrencyHistoriesPagePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CurrencyHistoriesPagePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
