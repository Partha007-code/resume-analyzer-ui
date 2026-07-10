import { Routes } from '@angular/router';

import { Upload } from './features/upload/upload';
import { Result } from './features/result/result';

export const routes: Routes = [

  {
    path: '',
    component: Upload
  },

  {
    path: 'result',
    component: Result
  }

];