import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Alb20 } from './alb2.0';

describe('Alb20', () => {
  let component: Alb20;
  let fixture: ComponentFixture<Alb20>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Alb20],
    }).compileComponents();

    fixture = TestBed.createComponent(Alb20);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
