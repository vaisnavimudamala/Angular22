import { TestBed } from '@angular/core/testing';
import { CanMatchFn } from '@angular/router';
import { offGuard } from './off-guard';

describe('offGuard', () => {
  const executeGuard: CanMatchFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => offGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
