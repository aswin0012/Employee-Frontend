import { Component, OnInit } from '@angular/core';
import { MediatorService } from '../mediator.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-data',
  templateUrl: './data.component.html',
  styleUrls: ['./data.component.css']
})
export class DataComponent  {

  constructor(private mediator:MediatorService,private router:Router){

  }
  Employee:any[]=[];

ngOnInit(data:any){
  this.mediator.getStatus(data).subscribe((data:any)=>{
    this.Employee=data.data;
    console.log(data)
  })

}
update(){
this.router.navigate(['/update']);
}
 delete(data:any){

  this.mediator.delete(data).subscribe((data:any)=>{
    
  })

 }

}
