import { TestBed } from '@angular/core/testing';
import { Datauserservice } from './datauserservice';

describe('Datauserservice', () => {
  let service: Datauserservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Datauserservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
