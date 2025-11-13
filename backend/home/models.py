from django.db import models

# Create your models here.


class SubmiteForNews(models.Model):
    email= models.CharField(max_length=255)
    message=models.CharField(max_length=500)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        managed = True
        db_table = "submites_for_news"