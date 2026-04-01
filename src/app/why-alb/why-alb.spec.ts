import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WhyAlb } from './why-alb';

describe('WhyAlb', () => {
  let component: WhyAlb;
  let fixture: ComponentFixture<WhyAlb>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WhyAlb],
    }).compileComponents();

    fixture = TestBed.createComponent(WhyAlb);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
