import { TestBed } from '@angular/core/testing';

import { AcademicYearStateService } from './academic-year-state';

describe('AcademicYearStateService', () => {
  let service: AcademicYearStateService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AcademicYearStateService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
