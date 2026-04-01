import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Albhub } from './albhub';

describe('Albhub', () => {
  let component: Albhub;
  let fixture: ComponentFixture<Albhub>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Albhub],
    }).compileComponents();

    fixture = TestBed.createComponent(Albhub);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
