import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { Result } from './result';

describe('Result', () => {
  let component: Result;
  let fixture: ComponentFixture<Result>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Result, RouterTestingModule],
    }).compileComponents();

    fixture = TestBed.createComponent(Result);
    component = fixture.componentInstance;
    component.analysis = {
      atsScore: 82,
      strengths: ['Strong technical depth'],
      weaknesses: ['Experience section needs more detail'],
      suggestions: ['Tailor keywords to the target role'],
    };
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the premium dashboard sections', () => {
    const native = fixture.nativeElement as HTMLElement;
    expect(native.textContent).toContain('Premium Resume Analysis Dashboard');
    expect(native.textContent).toContain('Skill Match');
    expect(native.textContent).toContain('AI Verdict');
  });
});
