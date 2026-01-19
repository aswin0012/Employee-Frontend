import { Component } from '@angular/core';
import { MediatorService } from '../mediator.service';

@Component({
  selector: 'app-add',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.css']
})
export class AddComponent {
  constructor(private m :MediatorService){

  }
submit(emp:any){

   this.m.add(emp).subscribe((data:any)=>{
    alert("success")

  })

 
}
  

}
