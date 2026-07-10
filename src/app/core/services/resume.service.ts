import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { ResumeAnalysisResponse  } from '../models/resume-analysis.model';

@Injectable({
  providedIn: 'root'
})
export class ResumeService {

  private http = inject(HttpClient);

  private readonly apiUrl =
    'http://localhost:8080/api/resume/analyze';

  analyzeResume(file: File): Observable<ResumeAnalysisResponse > {

    const formData = new FormData();

    formData.append('file', file);

    return this.http.post<ResumeAnalysisResponse >(
      this.apiUrl,
      formData
    );

  }

}