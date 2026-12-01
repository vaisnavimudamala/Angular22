import { TestBed } from '@angular/core/testing';
import { CanActivateChildFn } from '@angular/router';
import { activateGuard } from './activate-guard';

describe('activateGuard', () => {
  const executeGuard: CanActivateChildFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => activateGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
