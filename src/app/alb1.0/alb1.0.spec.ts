import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Alb10 } from './alb1.0';

describe('Alb10', () => {
  let component: Alb10;
  let fixture: ComponentFixture<Alb10>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Alb10],
    }).compileComponents();

    fixture = TestBed.createComponent(Alb10);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
