from django.urls import path
from .views import UserAPIView

urlpatterns = [
    path('', UserAPIView.as_view(), name='users'),
    path('<int:pk>/', UserAPIView.as_view(), name='user-detail'),
]