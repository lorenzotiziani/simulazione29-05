import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsegneComponent } from './consegne.component';

describe('ConsegneComponent', () => {
  let component: ConsegneComponent;
  let fixture: ComponentFixture<ConsegneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ConsegneComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsegneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
