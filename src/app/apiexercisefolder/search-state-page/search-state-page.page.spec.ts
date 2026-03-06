import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SearchStatePagePage } from './search-state-page.page';

describe('SearchStatePagePage', () => {
  let component: SearchStatePagePage;
  let fixture: ComponentFixture<SearchStatePagePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(SearchStatePagePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
