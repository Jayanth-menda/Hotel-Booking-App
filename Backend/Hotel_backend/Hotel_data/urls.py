from django.urls import path
from .views import RegisterView
from . import views

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('login/',views.userlogin,name='ulogin'),
    path('addhotel/',views.hotel,name='addhotel'),
    path('hotels/', views.list_hotels, name='list_hotels'),
    path('book/', views.book_room, name='book-room'),
    path('reset-password/', views.reset_password, name='reset_password'),
    path('search-hotels/', views.search_hotels, name='search_hotels'),
    path('delete-hotel/<int:id>/', views.delete_hotel, name='delete_hotel'),
    path('update/<int:id>/', views.update_hotel, name='update_hotel'),
]
