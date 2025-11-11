from django.db import models

# Create your models here.
class Genres(models.Model):
    genre = models.CharField(
        verbose_name='Жанр книги:',
        unique=True,default='Programming',
        max_length=200,
    )
    def __str__(self):
        return self.genre
class Authors(models.Model):
    name = models.CharField(
        max_length=50,
        verbose_name='Имя писателя:',
    )
    last_name = models.CharField(
        max_length=50,
        verbose_name='Фамилия писателя:'
    )
    birth_date = models.DateField(
        verbose_name='Дата рождения писателя:'
    )

    def __str__(self):
        return self.name
class Books(models.Model):
    title = models.CharField(
        max_length=250,
        verbose_name='Название книги:',)
    desc = models.TextField()
    pages = models.PositiveBigIntegerField(
        verbose_name='Количество страниц книги:'
    )
    isbn = models.PositiveBigIntegerField()
    price = models.PositiveBigIntegerField()
    count = models.PositiveBigIntegerField()
    image = models.ImageField(upload_to='books/')
    realised_date = models.DateField()
    genre = models.ManyToManyField(Genres)
    authors = models.ManyToManyField(Authors)

    def __str__(self):
        return self.title
