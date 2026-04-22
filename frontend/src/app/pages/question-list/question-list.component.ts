import {Component,OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {Router} from '@angular/router';
import {QuestionService} from '../../services/question.service';

@Component({
selector:'app-question-list',
standalone:true,
imports:[CommonModule],
templateUrl:'./question-list.component.html'
})
export class QuestionListComponent implements OnInit{

questions:any[]=[];

constructor(
private service:QuestionService,
private router:Router){}

ngOnInit(){
this.load();
}

load(){
this.service.getAll()
.subscribe(x=>this.questions=x);
}

add(){
this.router.navigate(['/create']);
}

remove(id:string){
this.service.delete(id)
.subscribe(()=>this.load());
}

}