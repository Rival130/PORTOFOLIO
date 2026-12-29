
from django.contrib import admin
from django.urls import path, include

from . import views

urlpatterns = [
    path('', views.index),
    path('about/', include('about.urls')),
    path('resume/', include('resume.urls')),
    path('services/', include('services.urls')),
    path('portfolio/', include('portfolio.urls')),
    path('contact/', include('contact.urls')),
    path('admin/', admin.site.urls),
]
