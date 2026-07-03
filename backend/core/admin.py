from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import Usuario, Categoria, Producto, ImagenProducto

admin.site.register(Usuario, UserAdmin)

@admin.register(Categoria)
class CategoriaAdmin(admin.ModelAdmin):
    list_display = ('nombre', 'estado')
    search_fields = ('nombre',)
    list_filter = ('estado',)

class ImagenProductoInline(admin.TabularInline):
    model = ImagenProducto
    extra = 1

@admin.register(Producto)
class ProductoAdmin(admin.ModelAdmin):
    list_display = ('nombre', 'categoria', 'precio', 'stock', 'estado', 'destacado')
    list_filter = ('estado', 'categoria', 'destacado')
    search_fields = ('nombre', 'modelo_compatible')
    inlines = [ImagenProductoInline]

admin.site.register(ImagenProducto)
