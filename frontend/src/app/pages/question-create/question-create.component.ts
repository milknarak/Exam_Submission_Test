import {Component,inject} from '@angular/core';
import {FormBuilder,ReactiveFormsModule,Validators} from '@angular/forms';
import {Router} from '@angular/router';
import {QuestionService} from '../../services/question.service';

@Component({
selector:'app-question-create',
standalone:true,
imports:[ReactiveFormsModule],
templateUrl:'./question-create.component.html'
})
export class QuestionCreateComponent{

private fb=inject(FormBuilder);
private service=inject(QuestionService);
private router=inject(Router);

form=this.fb.group({
title:['',Validators.required],
answer1:['',Validators.required],
answer2:['',Validators.required],
answer3:['',Validators.required],
answer4:['',Validators.required]
});

save(){
if(this.form.invalid)return;

this.service.create(this.form.value)
.subscribe(()=>this.router.navigate(['/']));
}

cancel(){
this.router.navigate(['/']);
}

}
