import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LawFirmRoi } from './law-firm-roi';

describe('LawFirmRoi', () => {
  let component: LawFirmRoi;
  let fixture: ComponentFixture<LawFirmRoi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LawFirmRoi],
    }).compileComponents();

    fixture = TestBed.createComponent(LawFirmRoi);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
