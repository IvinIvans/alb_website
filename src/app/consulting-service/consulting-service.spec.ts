import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsultingService } from './consulting-service';

describe('ConsultingService', () => {
  let component: ConsultingService;
  let fixture: ComponentFixture<ConsultingService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsultingService],
    }).compileComponents();

    fixture = TestBed.createComponent(ConsultingService);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
