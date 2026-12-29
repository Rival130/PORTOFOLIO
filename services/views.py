from django.shortcuts import render

# Create your views here.
def index(request):
    context = {
        'title': 'Services',
    }
    return render(request, 'services/index.html', context)