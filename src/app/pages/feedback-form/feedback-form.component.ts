import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-feedback-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './feedback-form.component.html'
})
export class FeedbackFormComponent {
  private fb = inject(FormBuilder);

  submitted = false;
  success = false;
  submissions: any[] = JSON.parse(localStorage.getItem('anime_suggestions') || '[]');

  form = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    animeTitle: ['', Validators.required],
    reason: ['', [Validators.required, Validators.minLength(10)]],
  });

  submit() {
    this.submitted = true;
    if (this.form.valid) {
      this.submissions.push({ ...this.form.value, submittedAt: new Date().toISOString() });
      localStorage.setItem('anime_suggestions', JSON.stringify(this.submissions));
      this.success = true;
      this.form.reset();
      this.submitted = false;
    } else {
      this.success = false;
    }
  }
}
