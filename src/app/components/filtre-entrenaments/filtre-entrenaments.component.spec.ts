import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FiltreEntrenaments } from './filtre-entrenaments.component';
import { provideRouter } from '@angular/router';


describe('FiltreEntrenaments', () => {
  let component: FiltreEntrenaments;
  let fixture: ComponentFixture<FiltreEntrenaments>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FiltreEntrenaments],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(FiltreEntrenaments);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
