import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

import { ResumeQualityItem } from '../result.models';

@Component({
  selector: 'app-resume-quality',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './resume-quality.html',
  styleUrl: './resume-quality.css',
})
export class ResumeQuality {
  @Input() items: ResumeQualityItem[] = [];

  getStatusClass(status: ResumeQualityItem['status']): string {
    switch (status) {
      case 'Excellent':
        return 'status excellent';
      case 'Strong':
        return 'status strong';
      case 'Good':
        return 'status good';
      default:
        return 'status needs-work';
    }
  }
}
