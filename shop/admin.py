from django.contrib import admin
from .models import Authors,Genres,Books


admin.site.register(Authors)
admin.site.register(Genres)
admin.site.register(Books)