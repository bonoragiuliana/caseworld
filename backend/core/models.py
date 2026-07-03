from django.db import models
from django.contrib.auth.models import AbstractUser

class Usuario(AbstractUser):
    # Extending Django's AbstractUser covers id, nombre(first_name), email, contraseña(password)
    # We add rol and estado
    ROLES = (
        ('admin', 'Administrador'),
        ('cliente', 'Cliente'),
    )
    rol = models.CharField(max_length=20, choices=ROLES, default='cliente')
    
    def __str__(self):
        return self.username

class Categoria(models.Model):
    nombre = models.CharField(max_length=100)
    descripcion = models.TextField(blank=True, null=True)
    estado = models.BooleanField(default=True) # True = active

    def __str__(self):
        return self.nombre

class Producto(models.Model):
    ESTADOS = (
        ('disponible', 'Disponible'),
        ('sin_stock', 'Sin Stock'),
        ('inactivo', 'Inactivo'),
    )
    nombre = models.CharField(max_length=200)
    descripcion = models.TextField()
    precio = models.DecimalField(max_digits=10, decimal_places=2)
    stock = models.IntegerField(default=0)
    color = models.CharField(max_length=50, blank=True, null=True)
    modelo_compatible = models.CharField(max_length=200, blank=True, null=True)
    categoria = models.ForeignKey(Categoria, on_delete=models.CASCADE, related_name='productos')
    estado = models.CharField(max_length=20, choices=ESTADOS, default='disponible')
    destacado = models.BooleanField(default=False)
    fecha_creacion = models.DateTimeField(auto_now_add=True)
    fecha_actualizacion = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.nombre} - {self.modelo_compatible}"

class ImagenProducto(models.Model):
    producto = models.ForeignKey(Producto, on_delete=models.CASCADE, related_name='imagenes')
    imagen = models.ImageField(upload_to='productos/')
    orden = models.IntegerField(default=0)
    principal = models.BooleanField(default=False)

    class Meta:
        ordering = ['orden']

    def __str__(self):
        return f"Imagen de {self.producto.nombre}"
