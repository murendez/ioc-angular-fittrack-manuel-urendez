
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DetallEntrenament } from './detall-entrenament.component';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('DetallEntrenament', () => {
  let component: DetallEntrenament;
  let fixture: ComponentFixture<DetallEntrenament>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetallEntrenament],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DetallEntrenament);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
