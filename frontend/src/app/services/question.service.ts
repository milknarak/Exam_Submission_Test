import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';

@Injectable({providedIn:'root'})
export class QuestionService{

api='http://localhost:5000/api/questions';

constructor(private http:HttpClient){}

getAll(){
 return this.http.get<any[]>(this.api);
}

create(payload:any){
 return this.http.post(this.api,payload);
}

delete(id:string){
 return this.http.delete(`${this.api}/${id}`);
}
}