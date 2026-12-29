from django.shortcuts import render

# Create your views here.
def index(request):
    context = {
        'title': 'Rivaldo Pedro Assis de Deus | IT & Networking',
    }
    return render(request, 'index.html', context)