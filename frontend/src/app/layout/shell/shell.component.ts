import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { TopbarComponent } from '../topbar/topbar.component';

@Component({
  selector: 'app-shell',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, SidebarComponent, TopbarComponent],
  template: `
    <div class="d-flex" style="min-height: 100vh;">
      <app-sidebar />
      <div class="d-flex flex-column flex-grow-1 overflow-hidden">
        <app-topbar />
        <main class="flex-grow-1 p-4 bg-light overflow-auto">
          <router-outlet />
        </main>
      </div>
    </div>
  `,
})
export class ShellComponent {}
