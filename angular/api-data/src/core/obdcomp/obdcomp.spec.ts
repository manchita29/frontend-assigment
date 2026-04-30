import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Obdcomp } from './obdcomp';

describe('Obdcomp', () => {
  let component: Obdcomp;
  let fixture: ComponentFixture<Obdcomp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Obdcomp],
    }).compileComponents();

    fixture = TestBed.createComponent(Obdcomp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
