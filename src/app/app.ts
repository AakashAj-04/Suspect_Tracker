import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <header class="app-header glass-panel">
      <div class="logo-area">
        <span class="logo-icon">🌐</span>
        <h1>Pertsol Intelligence Tracker</h1>
      </div>
      <div class="header-actions">
        <span class="user-badge">Admin</span>
      </div>
    </header>
    <main class="app-main-content">
      <router-outlet></router-outlet>
    </main>
  `
})
export class App {
  protected readonly title = signal('pertsol');
}
