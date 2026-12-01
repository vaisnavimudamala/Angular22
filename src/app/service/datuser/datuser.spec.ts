import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Datuser } from './datuser';

describe('Datuser', () => {
  let component: Datuser;
  let fixture: ComponentFixture<Datuser>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Datuser],
    }).compileComponents();

    fixture = TestBed.createComponent(Datuser);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
