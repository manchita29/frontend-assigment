import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Chid } from './chid';

describe('Chid', () => {
  let component: Chid;
  let fixture: ComponentFixture<Chid>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Chid],
    }).compileComponents();

    fixture = TestBed.createComponent(Chid);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
