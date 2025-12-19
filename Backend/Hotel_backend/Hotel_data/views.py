from django.shortcuts import render
from rest_framework.views import APIView
from django.contrib.auth.hashers import check_password
from rest_framework.response import Response
from rest_framework import status
from .serializers import UserSerializer,HotelSerializer,BookSerializer
from django.http import JsonResponse
from .models import Data
from .models import AddHotel
import json
from django.views.decorators.csrf import csrf_exempt
from rest_framework.decorators import api_view
from django.contrib.auth.hashers import make_password


class RegisterView(APIView):
    def post(self, request):
        serializer = UserSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({"message": "Registration Successful"}, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
@csrf_exempt
def userlogin(request):
    if request.method=='POST':
        data = json.loads(request.body)
        email = data.get('email')
        password = data.get('password')

        try:
            user = Data.objects.get(email=email)
            if check_password(password,user.password):
                return JsonResponse({'status': 'success', 'message': 'Login successful'})
            else:
                return JsonResponse({'status': 'error', 'message': 'Invalid password'})
        except Data.DoesNotExist:
            return JsonResponse({'status': 'error', 'message': 'User not found'})
    return JsonResponse({'status': 'error', 'message': 'Invalid request'})
@api_view(['GET', 'POST'])
def hotel(request):
    if request.method=='POST':
        serializer = HotelSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({"message": "Hotel added Successful"}, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    elif request.method == 'GET':
        hotels = AddHotel.objects.all()
        serializer = HotelSerializer(hotels, many=True)
        return Response(serializer.data)
    
@api_view(['GET'])
def list_hotels(request):
    if request.method=='GET':
        hotels = AddHotel.objects.all()
        serializer = HotelSerializer(hotels, many=True)
        return Response(serializer.data)
@csrf_exempt
@api_view(['POST'])
def book_room(request):
    print(request.data)
    serializer = BookSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        
        return Response({'message': 'Booking stored successfully!'})
    return Response(serializer.errors, status=400)

@csrf_exempt
def reset_password(request):
    if request.method == 'POST':
        data = json.loads(request.body)
        email = data.get('email')
        new_password = data.get('password')

        try:
            user = Data.objects.get(email=email)
            user.password = make_password(new_password)
            user.save()
            return JsonResponse({'message': 'Password reset successful'}, status=200)
        except Data.DoesNotExist:
            return JsonResponse({'error': 'User not found'}, status=404)
    return JsonResponse({'error': 'Invalid request'}, status=400)

def search_hotels(request):
    query = request.GET.get('q', '').strip()
    if query:
        hotels = AddHotel.objects.filter(hname__icontains=query)
    else:
        hotels = AddHotel.objects.all()
    data = [
        {
            "id": hotel.id,
            "name": hotel.hname,
            "cost": hotel.cost,
            "rooms": hotel.hrooms,
            "pic": hotel.pic.url if hotel.pic else None
        }
        for hotel in hotels
    ]

    return JsonResponse(data, safe=False)

@csrf_exempt
@api_view(['DELETE'])
def delete_hotel(request, id):
    try:
        hotel = AddHotel.objects.get(id=id)
        hotel.delete()
        return Response({"message": "Hotel deleted successfully"}, status=status.HTTP_200_OK)
    except AddHotel.DoesNotExist:
        return Response({"error": "Hotel not found"}, status=status.HTTP_404_NOT_FOUND)
@csrf_exempt
@api_view(['GET', 'PUT'])
def update_hotel(request, id):
    try:
        hotel = AddHotel.objects.get(id=id)
    except AddHotel.DoesNotExist:
        return Response({"error": "Hotel not found"}, status=status.HTTP_404_NOT_FOUND)
    if request.method == 'GET':
        serializer = HotelSerializer(hotel)
        return Response(serializer.data)
    elif request.method == 'PUT':
        serializer = HotelSerializer(hotel, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({"message": "Hotel updated successfully", "hotel": serializer.data}, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
