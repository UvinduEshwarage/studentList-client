import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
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
  onSaveStudent(){
    this.http.post("https://localhost:7282/api/StudentMaster",this.studentObj).subscribe({
      next: (result:any) => {
        
        this.getAllStudents();
      },
      error:(error)=>{
        console.log(error);
        console.log(error.error.errors);
        
      }
    })
  }
  onEdit(student:any){
    this.studentObj = {...student};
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
