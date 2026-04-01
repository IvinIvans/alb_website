import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EBillingServices } from './e-billing-services';

describe('EBillingServices', () => {
  let component: EBillingServices;
  let fixture: ComponentFixture<EBillingServices>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EBillingServices],
    }).compileComponents();

    fixture = TestBed.createComponent(EBillingServices);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
