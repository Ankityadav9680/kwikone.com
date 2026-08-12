from django.db import models


class Contact(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    phone = models.CharField(max_length=20)
    location = models.CharField(max_length=200)
    image = models.ImageField(upload_to="contact_images/")
    message = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name


class SolarPanel(models.Model):
    title = models.CharField(max_length=100)
    image = models.ImageField(upload_to="solar_panels/")

    def __str__(self):
        return self.title