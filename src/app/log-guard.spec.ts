import { TestBed } from '@angular/core/testing';
import { CanDeactivateFn } from '@angular/router';
import { logGuard } from './log-guard';

describe('logGuard', () => {
  const executeGuard: CanDeactivateFn<unknown> = (...guardParameters) =>
    TestBed.runInInjectionContext(() => logGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
