import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlbWeb } from './alb-web';

describe('AlbWeb', () => {
  let component: AlbWeb;
  let fixture: ComponentFixture<AlbWeb>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlbWeb],
    }).compileComponents();

    fixture = TestBed.createComponent(AlbWeb);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
