from django.contrib import admin
from django.urls import path,include
from rest_framework.routers import DefaultRouter
from .views import *

router = DefaultRouter()

router.register("jobs",JobViewSet,basename="jobs")
router.register("applicants",ApplicantViewSet,basename="applicants")

urlpatterns = [
    path('login/', LogInView.as_view(),name="login"),
    path('register/', RegisterView.as_view(),name="register"),
    
]+router.urls
