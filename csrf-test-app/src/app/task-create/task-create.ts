import { Component, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-create',
  standalone: true,
  imports: [CommonModule],
  template: `<button (click)="sendPost()">Create Task</button>`
})
export class TaskCreateComponent {
  private http = inject(HttpClient);

  constructor() {
    // Initial GET to retrieve and set CSRF cookie if needed
    this.http.get('http://localhost:8000/create/', { withCredentials: true })
      .subscribe({
        next: response => console.log('GET success', response),
        error: err => console.error('GET error', err),
      });
  }

  // Helper function to read a cookie by name
  private getCookie(name: string): string | null {
    const cookies = document.cookie ? document.cookie.split('; ') : [];
    for (const cookie of cookies) {
      const [cookieName, cookieValue] = cookie.split('=');
      if (cookieName === name) {
        return decodeURIComponent(cookieValue);
      }
    }
    return null;
  }

  sendPost() {
    // Manually read CSRF token cookie
    const csrfToken = this.getCookie('csrftoken');
    console.log('CSRF Token:', csrfToken);

    // Set the X-CSRFToken header with the token from cookie
    const headers = new HttpHeaders({
      'X-CSRFToken': csrfToken || ''
    });
    console.log(headers);
    // Make POST request with credentials and CSRF header
    this.http.post('http://localhost:8000/create/', {}, { headers: headers, withCredentials: true })
      .subscribe({
        next: response => console.log('POST success', response),
        error: err => console.error('POST error', err),
      });
  }
}
