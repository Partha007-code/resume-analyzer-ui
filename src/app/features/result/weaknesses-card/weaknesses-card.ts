import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-weaknesses-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './weaknesses-card.html',
  styleUrl: './weaknesses-card.css',
})
export class WeaknessesCard {
  @Input() items: string[] = [];
}
