import { TestBed } from '@angular/core/testing';
import { Serviceapp } from './serviceapp';

describe('Serviceapp', () => {
  let service: Serviceapp;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Serviceapp);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
