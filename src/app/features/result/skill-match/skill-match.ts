import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

import { SkillMatchItem } from '../result.models';

@Component({
  selector: 'app-skill-match',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skill-match.html',
  styleUrl: './skill-match.css',
})
export class SkillMatch {
  @Input() skills: SkillMatchItem[] = [];
}
