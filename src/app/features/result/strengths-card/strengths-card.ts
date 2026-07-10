import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-strengths-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './strengths-card.html',
  styleUrl: './strengths-card.css',
})
export class StrengthsCard {
  @Input() items: string[] = [];
}
