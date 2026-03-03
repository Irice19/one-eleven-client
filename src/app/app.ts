import { HttpClient, HttpParams } from '@angular/common/http';
import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  protected readonly title = signal('one-eleven-client');
  constructor(private http: HttpClient) { }
  email: string = '';
  link: string = '';

  private baseUrl =
    'https://yhxzjyykdsfkdrmdxgho.supabase.co/functions/v1/application-task?url=';


  submit() {
    console.log('clicked')
    this.callFunction(this.link, this.email)
      .subscribe({
        next: (res) => {
          console.log('Success:', res);
        },
        error: (err) => {
          console.error('Error:', err);
        }
      });
  }

  callFunction(url: string, email: string): Observable<any> {

    const api = this.baseUrl + url + '&email=' + email
    console.log('************', api)
    return this.http.get(this.baseUrl);
  }

}
