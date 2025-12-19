from django.db import models

# Create your models here.
class Data(models.Model):
    fname=models.CharField(max_length=50)
    lname=models.CharField(max_length=50)
    mobile=models.BigIntegerField()
    aadhar=models.BigIntegerField()
    email=models.EmailField(max_length=254)
    password=models.CharField(max_length=250)
    confirm_password=models.CharField(max_length=250)
class AddHotel(models.Model):
    hname = models.CharField(max_length=100)
    cost = models.IntegerField()
    hrooms = models.IntegerField()
    pic = models.ImageField(upload_to='hotel_images/', null=True, blank=True)


class Book(models.Model):
    hotelName=models.CharField(max_length=50)
    firstName=models.CharField(max_length=50)
    lastName=models.CharField(max_length=50)
    mobile=models.BigIntegerField()
    email=models.CharField(max_length=50)
    checkin=models.DateField()
    checkout=models.DateField()
    numDays=models.IntegerField()
    adult=models.IntegerField()
    child=models.IntegerField()
    amount=models.BigIntegerField()
    



