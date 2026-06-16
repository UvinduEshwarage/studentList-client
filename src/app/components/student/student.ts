import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { form } from '@angular/forms/signals';
import { Title } from '@angular/platform-browser';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './student.html',
  styleUrls: ['./student.css'],
})
export class Student implements OnInit {

  studentObj : any = {
    "studentId": 0,
    "studentName": "",
    "mobileNo": "",
    "email": "",
    "city": "",
    "state": "",
    "pincode": "",
    "address1": "",
    "address2": ""
  };
  http = inject(HttpClient);
  studentList : any[] =[]

  ngOnInit(): void {
    this.getAllStudents();
  }
  getAllStudents(){
    this.http.get("https://localhost:7282/api/StudentMaster").subscribe({
      next: (result:any) => {
        
        this.studentList = result;
      },
      error: (error)=>{
        
      }
    })
  }
  onSaveStudent() {
  this.http.post(
    "https://localhost:7282/api/StudentMaster",
    this.studentObj
  ).subscribe({
    next: (result: any) => {

      // Reload student list
      this.getAllStudents();

      // Reset form object
      this.studentObj = {
        studentId: 0,
        studentName: '',
        email: '',
        mobileNo: ''
      };

      Swal.fire({
        icon: 'success',
        title: 'Success',
        text: 'Student saved successfully!'
      });
    },
    error: (error) => {
      console.log(error);
      console.log(error.error.errors);

      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to save student!'
      });
    }
  });
}
  onEdit(student:any){
    this.studentObj = {...student};
  }
  onDelete(student:any){
    this.http.delete(`https://localhost:7282/api/StudentMaster/${student.studentId}`).subscribe({
      next: (res:any) => {
        Swal.fire({
          icon: 'success',
          title: 'Success',
          text: 'Student deleted successfully!',
          confirmButtonText: 'OK'
        });
        this.getAllStudents();
      },
      error:(error)=>{
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Failed to delete student!',
        })
      }
    });
  }
  onUpdateStudent(){
    this.http.put("https://localhost:7282/api/StudentMaster",
      this.studentObj)
      .subscribe({
      next: (res:any) => {
        Swal.fire({
          icon: 'success',
          title: 'Success',
          text: 'Student updated successfully!',
          confirmButtonText: 'OK'
        });
        this.getAllStudents();
      },
      error:(error)=>{
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Failed to update student!',
        });
        console.log(error);

      }
    })
  }
}
