from rest_framework import serializers
from .models import Data,AddHotel,Book
from django.contrib.auth.hashers import make_password

class UserSerializer(serializers.ModelSerializer):
    confirmPassword = serializers.CharField(write_only=True)

    class Meta:
        model = Data
        fields = ['fname', 'lname', 'mobile', 'aadhar', 'email', 'password', 'confirmPassword']

    def validate(self, data):
        if data['password'] != data['confirmPassword']:
            raise serializers.ValidationError("Passwords do not match")
        return data

    def create(self, validated_data):
        validated_data.pop('confirmPassword')
        validated_data['password'] = make_password(validated_data['password'])
        return Data.objects.create(**validated_data)
    
class HotelSerializer(serializers.ModelSerializer):
    class Meta:
        model=AddHotel
        fields= '__all__'
        

class BookSerializer(serializers.ModelSerializer):
    class Meta:
        model = Book  
        fields = [
            'hotelName','firstName','lastName', 'email', 'mobile', 'numDays',
            'amount', 'checkin', 'checkout', 'adult', 'child'
        ]

    
