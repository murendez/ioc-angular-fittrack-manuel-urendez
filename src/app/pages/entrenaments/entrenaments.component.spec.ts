import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Entrenaments } from './entrenaments.component';

describe('Entrenaments', () => {
  let component: Entrenaments;
  let fixture: ComponentFixture<Entrenaments>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Entrenaments],
    }).compileComponents();

    fixture = TestBed.createComponent(Entrenaments);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
