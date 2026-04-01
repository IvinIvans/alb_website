import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BillingGuidelines } from './billing-guidelines';

describe('BillingGuidelines', () => {
  let component: BillingGuidelines;
  let fixture: ComponentFixture<BillingGuidelines>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BillingGuidelines],
    }).compileComponents();

    fixture = TestBed.createComponent(BillingGuidelines);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
