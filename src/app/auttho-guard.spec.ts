import { TestBed } from '@angular/core/testing';
import { CanActivateChildFn } from '@angular/router';
import { autthoGuard } from './auttho-guard';

describe('autthoGuard', () => {
  const executeGuard: CanActivateChildFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => autthoGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
