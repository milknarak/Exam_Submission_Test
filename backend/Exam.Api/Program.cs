var builder=WebApplication.CreateBuilder(args);
builder.Services.AddControllers();
builder.Services.AddCors(o=>o.AddPolicy("all",p=>p.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod()));
var app=builder.Build();
app.UseCors("all");
app.MapControllers();
app.Run("http://localhost:5000");