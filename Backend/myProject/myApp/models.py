from django.db import models
from django.contrib.auth.models import AbstractUser


class CustomUser(AbstractUser):
    
    
    USER =[
        ('Recruiter','Recruiter'),
        ('Seeker','Seeker'),
    ]
    
    User_Type = models.CharField(max_length=100,null=True,choices=USER)
    
    

class JobModel(models.Model):

    Created_By = models.ForeignKey(CustomUser,on_delete=models.CASCADE,null=True)
    Job_Title = models.CharField(max_length=100, blank=True, null=True)
    Job_Description = models.TextField(null=True)
    
    
    def __str__(self):
        return self.Job_Title+"-"+self.Created_By.username
    
    
class ApplicantModel(models.Model):

    applied_by = models.ForeignKey(CustomUser, on_delete=models.CASCADE, null=True)
    job = models.ForeignKey(JobModel, on_delete=models.CASCADE, null=True)

    Application_Title = models.CharField(max_length=100,null=True)
    Cover_Letter = models.TextField(null=True)


    
