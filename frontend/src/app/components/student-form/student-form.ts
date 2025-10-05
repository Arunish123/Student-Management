import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { StudentService, Student } from '../../services/student';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.html',
   standalone: true,
   imports: [CommonModule, ReactiveFormsModule],
  styleUrls: ['./student-form.css']
})
export class StudentFormComponent implements OnInit {
  studentForm = new FormGroup({
    name: new FormControl('', { nonNullable: true }),
    email: new FormControl('', { nonNullable: true }),
    age: new FormControl(0, { nonNullable: true }),
    course: new FormControl('', { nonNullable: true })
  });

  studentId: string | null = null;

  constructor(
    private studentService: StudentService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.studentId = this.route.snapshot.paramMap.get('id');
    if (this.studentId) {
      this.loadStudent(this.studentId);
    }
  }

  loadStudent(id: string) {
    this.studentService.getStudent(id).subscribe(student => {
      this.studentForm.patchValue({
        name: student.name,
        email: student.email,
        age: student.age,
        course: student.course
      });
    });
  }

  saveStudent() {
    const student: Student = this.studentForm.getRawValue() as Student;

    if (this.studentId) {
      this.studentService.updateStudent(this.studentId, student)
        .subscribe(() => this.router.navigate(['/students']));
    } else {
      this.studentService.addStudent(student)
        .subscribe(() => this.router.navigate(['/students']));
    }
  }
}
