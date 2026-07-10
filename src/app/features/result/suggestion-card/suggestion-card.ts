import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-suggestion-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './suggestion-card.html',
  styleUrl: './suggestion-card.css',
})
export class SuggestionCard {
  @Input() suggestion = '';
  @Input() icon = '💡';
  copied = false;

  copy(): void {
    navigator.clipboard.writeText(this.suggestion).then(() => {
      this.copied = true;
      window.setTimeout(() => {
        this.copied = false;
      }, 2000);
    });
  }
}
