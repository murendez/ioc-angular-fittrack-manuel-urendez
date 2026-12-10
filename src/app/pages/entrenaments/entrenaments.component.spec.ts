
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Entrenaments } from './entrenaments.component';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('Entrenaments', () => {
  let component: Entrenaments;
  let fixture: ComponentFixture<Entrenaments>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Entrenaments],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Entrenaments);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
