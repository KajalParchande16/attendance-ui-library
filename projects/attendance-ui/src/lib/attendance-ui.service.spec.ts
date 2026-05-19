import { TestBed } from '@angular/core/testing';

import { AttendanceUiService } from './attendance-ui.service';

describe('AttendanceUiService', () => {
  let service: AttendanceUiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AttendanceUiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
