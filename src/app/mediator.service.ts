import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MediatorService {

constructor(private http:HttpClient){

}

add(data:any){
return this.http.post("http://localhost:8080/emp/add",data);}
get(data:any){
 return this.http.get("http://localhost:8080/emp/fetch",data)
}

getStatus(data:any){
  return this.http.get("http://localhost:8080/emp/active",data)
}
update(id :number, data:any){
  return this.http.put(`http://localhost:8080/emp/update/${id}`, data);
}
delete(id:number){
  return this.http.delete(`http://localhost:8080/emp/delete/${id}`);
}
}

 
