import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { ResumeService } from '../../core/services/resume.service';
import { ResumeAnalysisResponse } from '../../core/models/resume-analysis.model';

@Component({
  selector: 'app-upload',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './upload.html',
  styleUrl: './upload.css'
})
export class Upload {

  private resumeService = inject(ResumeService);
  private router = inject(Router);
  private readonly resultStorageKey = 'resume-analysis-result';

  selectedFile: File | null = null;

  isDragging = false;

  isLoading = false;

  analysisResult?: ResumeAnalysisResponse;

  onFileSelected(event: Event): void {

    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
    }

  }

  onDragOver(event: DragEvent): void {

    event.preventDefault();

    this.isDragging = true;

  }

  onDragLeave(event: DragEvent): void {

    event.preventDefault();

    this.isDragging = false;

  }

  onDrop(event: DragEvent): void {

    event.preventDefault();

    this.isDragging = false;

    if (event.dataTransfer?.files.length) {
      this.selectedFile = event.dataTransfer.files[0];
    }

  }

  analyzeResume(): void {

    if (!this.selectedFile) {

      alert('Please select a PDF first.');

      return;

    }

    this.isLoading = true;

    this.resumeService.analyzeResume(this.selectedFile).subscribe({

      next: (response) => {

        this.analysisResult = response;

        console.log(response);

        this.persistResult(response);
        this.isLoading = false;

        this.router.navigate(['/result'], {

          state: {
            result: response
          }

        });

      },

      error: (error) => {

        console.error(error);

        this.isLoading = false;

        alert('Failed to analyze resume.');

      }

    });

  }

  private persistResult(result: ResumeAnalysisResponse): void {
    if (typeof window === 'undefined') {
      return;
    }

    window.sessionStorage.setItem(this.resultStorageKey, JSON.stringify(result));
  }

}