from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='index'),
    path("home/", views.home, name="home"),
    path("About_us/", views.About_us, name="About_us"),
    path("Services/", views.Services, name="Services"),
    path("Gallery/", views.Gallery, name="Gallery"),
    path("Contact/", views.contact, name="Contact"),
]