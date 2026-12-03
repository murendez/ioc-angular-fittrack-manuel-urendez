import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DetallEntrenament } from './detall-entrenament.component';

describe('DetallEntrenament', () => {
  let component: DetallEntrenament;
  let fixture: ComponentFixture<DetallEntrenament>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetallEntrenament],
    }).compileComponents();

    fixture = TestBed.createComponent(DetallEntrenament);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
