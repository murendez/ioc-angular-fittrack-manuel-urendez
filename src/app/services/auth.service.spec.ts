
import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('ha de permetre iniciar sessió amb credencials correctes', () => {
    expect(service.login('admin', 'fittrack123')).toBe(true);
    expect(service.autenticat()).toBe(true);
  });

  it('ha de rebutjar les credencials incorrectes', () => {
    expect(service.login('admin', 'incorrecta')).toBe(false);
    expect(service.autenticat()).toBe(false);
  });

  it('ha de permetre tancar la sessió', () => {
    service.login('admin', 'fittrack123');
    service.logout();

    expect(service.autenticat()).toBe(false);
  });
});
