from django.shortcuts import render, redirect
from django.contrib import messages
from .models import Contact, SolarPanel



def index(request):
    return render(request, 'index.html')

def home(request):
    return render(request, 'home.html')


def About_us(request):
    return render(request, 'About_us.html')

def Services(request):
    return render(request, 'Services.html')

def Gallery(request):
    panels = SolarPanel.objects.all()

    return render(request, "Gallery.html", {
        "panels": panels,
    })



def contact(request):
    if request.method == "POST":
        Contact.objects.create(
            name=request.POST.get("name"),
            email=request.POST.get("email"),
            phone=request.POST.get("phone"),
            location=request.POST.get("location"),
            image=request.FILES.get("image"),
            message=request.POST.get("message"),
        )

        messages.success(request, "Thank you! Your message has been sent successfully.")
        return redirect("/")

    return render(request, "contact.html")