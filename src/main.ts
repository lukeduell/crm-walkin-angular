import { bootstrapApplication } from '@angular/platform-browser';
import { AppShellComponent } from './app/app-shell';
import { appConfig } from './app/app.config';

// AG Grid module registration
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community';
ModuleRegistry.registerModules([AllCommunityModule]);

bootstrapApplication(AppShellComponent, appConfig)
  .catch((err) => console.error(err));
