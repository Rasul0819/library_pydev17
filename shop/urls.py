from django.urls import path
from .views import homepage,detail
urlpatterns = [
    path('',homepage,name='home'),
    path('book/<int:pk>/',detail,name='dawlet')
]