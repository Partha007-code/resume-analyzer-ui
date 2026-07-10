import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-ai-verdict',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ai-verdict.html',
  styleUrl: './ai-verdict.css',
})
export class AiVerdict {
  @Input() title = 'AI Verdict';
  @Input() summary = 'Strong fit for modern frontend roles.';
  @Input() bullets: string[] = [];
}
