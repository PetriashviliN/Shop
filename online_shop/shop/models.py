from django.db import models

class Product(models.Model):
    title = models.CharField(max_length=200)
    price = models.FloatField()
    image = models.CharField(max_length=200)  # ან ImageField
    description = models.TextField()
    category = models.CharField(max_length=50)
    subcategory = models.CharField(max_length=50)
    brand = models.CharField(max_length=50)
    rating = models.IntegerField()
    
    def __str__(self):
        return self.title
# ____________________________________________________________________________________________________________







