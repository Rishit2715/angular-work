import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { StudentService } from '../../../services/student.service';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './student-form.html',
  styleUrls: ['./student-form.css']
})
export class StudentForm {

  private fb = inject(FormBuilder);
  private studentService = inject(StudentService);
  private route = inject(ActivatedRoute);
  private router = inject(Router); // ✅ Add Router

  isEdit = false;
  id: number | null = null;

  studentForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    age: [null, [Validators.required, Validators.min(10), Validators.max(100)]]
  });

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    this.isEdit = !!idParam && !isNaN(+idParam);

    if (this.isEdit) {
      this.id = Number(idParam);
      this.studentService.get(this.id!).subscribe({
        next: (s) => {
          this.studentForm.patchValue({
            name: s.name,
            email: s.email,
            age: s.age ?? null
          });
        }
      });
    }
  }

  onFormSubmit(): void {
    if (this.studentForm.invalid) return;

    const studentData = this.studentForm.value;

    if (this.isEdit && this.id) {
      this.studentService.update(this.id, studentData).subscribe({
        next: () => {
          alert('Student updated successfully!');
          this.router.navigate(['/students']); // ✅ Redirect to list
        }
      });
    } else {
      this.studentService.create(studentData).subscribe({
        next: () => {
          alert('Student added successfully!');
          this.router.navigate(['/students']); 
        }
      });
    }
  }
}
