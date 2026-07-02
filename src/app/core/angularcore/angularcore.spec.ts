import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Angularcore } from './angularcore';

describe('Angularcore', () => {
  let component: Angularcore;
  let fixture: ComponentFixture<Angularcore>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Angularcore]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Angularcore);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
