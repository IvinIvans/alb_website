import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Iim } from './iim';

describe('Iim', () => {
  let component: Iim;
  let fixture: ComponentFixture<Iim>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Iim],
    }).compileComponents();

    fixture = TestBed.createComponent(Iim);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
