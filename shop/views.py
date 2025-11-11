from django.shortcuts import render,get_object_or_404
from .models import Books
# Create your views here.
from django.db.models import Q

def homepage(request):
    books = Books.objects.all()
    
    if request.method=='POST':
        query = request.POST['izlew']
        results = Books.objects.filter(Q(title__icontains=query)|Q(desc__icontains=query)|Q(genre__genre__icontains=query)).distinct()
        context_menu = {'results':results}
        return render(request,'search_results.html',context_menu)
    context_menu = {
        'kitaplar':books
    }
    return render(request,'home.html',context_menu)


def detail(request,pk):
    # book = Books.objects.filter(id=pk)#get_object_or_404
    book = get_object_or_404(Books,id=pk)

    context = {'kitap':book}
    print(context)

    return render(request,'detail.html',context)