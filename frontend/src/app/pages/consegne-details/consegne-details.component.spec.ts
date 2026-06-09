import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsegneDetailsComponent } from './consegne-details.component';

describe('ConsegneDetailsComponent', () => {
  let component: ConsegneDetailsComponent;
  let fixture: ComponentFixture<ConsegneDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ConsegneDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsegneDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
