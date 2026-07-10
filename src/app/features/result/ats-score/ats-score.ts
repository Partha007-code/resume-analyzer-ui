import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-ats-score',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ats-score.html',
  styleUrl: './ats-score.css',
})
export class AtsScore {
  @Input() score = 0;

  readonly radius = 90;
  readonly circumference = 2 * Math.PI * this.radius;

  get normalizedScore(): number {
    return Math.min(100, Math.max(0, this.score));
  }

  get progressOffset(): number {
    return this.circumference * (1 - this.normalizedScore / 100);
  }

  get progressColor(): string {
    if (this.normalizedScore >= 90) {
      return 'url(#scoreGradient)';
    }

    if (this.normalizedScore >= 75) {
      return '#38bdf8';
    }

    if (this.normalizedScore >= 60) {
      return '#f59e0b';
    }

    return '#ef4444';
  }

  get verdict(): string {
    if (this.normalizedScore >= 90) {
      return 'Excellent';
    }

    if (this.normalizedScore >= 75) {
      return 'Very Good';
    }

    if (this.normalizedScore >= 60) {
      return 'Good';
    }

    return 'Needs Improvement';
  }

  get verdictClass(): string {
    if (this.normalizedScore >= 90) {
      return 'verdict verdict-excellent';
    }

    if (this.normalizedScore >= 75) {
      return 'verdict verdict-very-good';
    }

    if (this.normalizedScore >= 60) {
      return 'verdict verdict-good';
    }

    return 'verdict verdict-needs-work';
  }
}
