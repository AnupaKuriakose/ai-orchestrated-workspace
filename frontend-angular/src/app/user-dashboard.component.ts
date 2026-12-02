import { Component, signal, computed, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-dashboard',
  standalone: true, // Rule: Must be standalone
  imports: [CommonModule],
  template: `
    <div class="dashboard-card">
      <h2>Welcome, {{ username() }}</h2>
      <p class="status">Account Status: <strong>{{ computedStatus() }}</strong></p>
      
      <div class="actions">
        <button (click)="toggleStatus()" class="btn-primary">
          Toggle Active State
        </button>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-card { padding: 1.5rem; border: 1px solid #eaeaea; border-radius: 8px; }
    .btn-primary { background: #3b82f6; color: white; padding: 0.5rem 1rem; border: none; cursor: pointer; }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush // Rule: Enforce OnPush performance
})
export class UserDashboardComponent {
  // Local state tracking using clean native Angular Signals
  public username = signal<string>('John Doe');
  public isActive = signal<boolean>(true);

  // Deriving values smoothly with computed signals
  public computedStatus = computed(() => this.isActive() ? 'Active' : 'Suspended');

  public toggleStatus(): void {
    this.isActive.update(state => !state);
  }
}

