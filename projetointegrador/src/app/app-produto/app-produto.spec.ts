import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppProduto } from './app-produto';

describe('AppProduto', () => {
  let component: AppProduto;
  let fixture: ComponentFixture<AppProduto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AppProduto],
    }).compileComponents();

    fixture = TestBed.createComponent(AppProduto);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
