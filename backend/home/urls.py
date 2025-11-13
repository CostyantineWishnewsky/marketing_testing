
from django.urls import path
from . import views

urlpatterns = [
    path('messages', views.submite_for_news_message_store, name='submite_for_news'),
    path('csrf', views.get_csrf_token, name='get_csrf_token'),
]