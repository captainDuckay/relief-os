import { provideBrowserGlobalErrorListeners } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { Os } from './app/os';

bootstrapApplication(Os, { providers: [provideBrowserGlobalErrorListeners()] }).catch((error) =>
  console.error(error),
);
