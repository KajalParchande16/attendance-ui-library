import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AttendanceUiComponent } from './attendance-ui.component';

describe('AttendanceUiComponent', () => {
  let component: AttendanceUiComponent;
  let fixture: ComponentFixture<AttendanceUiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AttendanceUiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AttendanceUiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
