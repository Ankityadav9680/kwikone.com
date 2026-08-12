from django.contrib import admin
from .models import Contact, SolarPanel


@admin.register(Contact)
class ContactAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "phone", "location", "created_at")


@admin.register(SolarPanel)
class SolarPanelAdmin(admin.ModelAdmin):
    list_display = ("title",)