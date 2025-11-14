import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TaskCreateComponent } from './task-create/task-create';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TaskCreateComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('csrf-test-app');
}
