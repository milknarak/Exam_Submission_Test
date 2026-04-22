using Microsoft.AspNetCore.Mvc;
namespace Exam.Api.Controllers;

[ApiController]
[Route("api/questions")]
public class QuestionsController:ControllerBase
{
 static List<Question> db = new();

 [HttpGet]
 public IActionResult Get()=>Ok(db.OrderBy(x=>x.No));

 [HttpPost]
 public IActionResult Post(CreateQuestionRequest r)
 {
   db.Add(new Question{
    Id=Guid.NewGuid(),
    No=db.Count+1,
    Title=r.Title,
    Choices=new(){r.Answer1,r.Answer2,r.Answer3,r.Answer4}
   });
   return Ok();
 }

 [HttpDelete("{id}")]
 public IActionResult Delete(Guid id)
 {
   db=db.Where(x=>x.Id!=id).OrderBy(x=>x.No).ToList();
   for(int i=0;i<db.Count;i++)
      db[i].No=i+1;

   return Ok();
 }
}

public class Question{
 public Guid Id{get;set;}
 public int No{get;set;}
 public string Title{get;set;}="";
 public List<string> Choices{get;set;}=new();
}

public class CreateQuestionRequest{
 public string Title{get;set;}="";
 public string Answer1{get;set;}="";
 public string Answer2{get;set;}="";
 public string Answer3{get;set;}="";
 public string Answer4{get;set;}="";
}