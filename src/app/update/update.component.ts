import { Component } from '@angular/core';
import { MediatorService } from '../mediator.service';

@Component({
  selector: 'app-update',
  templateUrl: './update.component.html',
  styleUrls: ['./update.component.css']
})
export class UpdateComponent {

  constructor(private mediator:MediatorService){}

    submit(emp:any){

      this.mediator.update(emp.id,emp).subscribe((data:any)=>{
        alert("Updated");

      })

    }





  
}
