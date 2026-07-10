import { CommonModule } from '@angular/common';
import { Component, inject, AfterViewInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';

import { ResumeAnalysisResponse } from '../../core/models/resume-analysis.model';

@Component({
  selector: 'app-result',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './result.html',
  styleUrl: './result.css',
})
export class Result implements AfterViewInit {
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);
  private readonly resultStorageKey = 'resume-analysis-result';
  readonly radius = 90;
  readonly circumference = 2 * Math.PI * this.radius;
  animatedProgressOffset: number;

  analysis: ResumeAnalysisResponse = {
    atsScore: 0,
    strengths: [],
    weaknesses: [],
    suggestions: [],
  };

  constructor() {
    const navigation = this.router.getCurrentNavigation();
    const stateResult = navigation?.extras.state?.['result'] as ResumeAnalysisResponse | undefined;
    const storedResult = this.readStoredResult();

    this.analysis = stateResult ?? storedResult ?? this.analysis;
    // Start with full circle (0% progress - offset is hidden)
    this.animatedProgressOffset = this.circumference;
  }

  ngAfterViewInit(): void {
    // Trigger animation with slight delay to ensure rendering
    setTimeout(() => {
      this.animatedProgressOffset = this.progressOffset;
      this.cdr.markForCheck();
    }, 100);
  }

  get scorePercent(): number {
    return Math.min(100, Math.max(0, this.analysis.atsScore));
  }

  get verdict(): string {
    const score = this.scorePercent;
    if (score >= 90) return 'Excellent';
    if (score >= 75) return 'Very Good';
    if (score >= 60) return 'Good';
    return 'Needs Work';
  }

  get verdictClass(): string {
    const score = this.scorePercent;
    if (score >= 90) return 'verdict-excellent';
    if (score >= 75) return 'verdict-very-good';
    if (score >= 60) return 'verdict-good';
    return 'verdict-needs-work';
  }

  get progressOffset(): number {
    return this.circumference * (1 - this.scorePercent / 100);
  }

  get progressColor(): string {
    const score = this.scorePercent;
    if (score >= 90) return 'url(#greenGradient)';
    if (score >= 75) return 'url(#blueGradient)';
    if (score >= 60) return 'url(#orangeGradient)';
    return 'url(#redGradient)';
  }

  goToUpload(): void {
    this.router.navigate(['/']);
  }

  downloadReport(): void {
    import('jspdf').then(({ jsPDF }) => {
      const doc = new jsPDF();
      doc.setFillColor(8, 17, 31);
    doc.rect(0, 0, 210, 297, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(20);
    doc.text('AI Resume Analysis Report', 16, 24);

    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.text(`ATS Score: ${this.analysis.atsScore}/100`, 16, 40);
    doc.text('Strengths', 16, 56);
    this.analysis.strengths.forEach((item, index) => {
      doc.text(`• ${item}`, 20, 64 + index * 8);
    });

    const strengthsEnd = 64 + this.analysis.strengths.length * 8;
    doc.text('Weaknesses', 16, strengthsEnd + 12);
    this.analysis.weaknesses.forEach((item, index) => {
      doc.text(`• ${item}`, 20, strengthsEnd + 20 + index * 8);
    });

      const weaknessesEnd = strengthsEnd + 20 + this.analysis.weaknesses.length * 8;
      doc.text('Suggestions', 16, weaknessesEnd + 12);
      this.analysis.suggestions.forEach((item, index) => {
        doc.text(`• ${item}`, 20, weaknessesEnd + 20 + index * 8);
      });

      doc.save('ai-resume-analysis-report.pdf');
    });
  }

  private readStoredResult(): ResumeAnalysisResponse | null {
    if (typeof window === 'undefined') {
      return null;
    }

    const stored = window.sessionStorage.getItem(this.resultStorageKey);
    if (!stored) {
      return null;
    }

    window.sessionStorage.removeItem(this.resultStorageKey);
    return JSON.parse(stored) as ResumeAnalysisResponse;
  }
}
