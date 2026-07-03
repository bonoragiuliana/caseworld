# Case World - MVP

Sistema de Catálogo Digital y Gestión Interna de Stock para **Case World**, un emprendimiento dedicado a la venta de fundas y accesorios para celulares.

## Arquitectura del Proyecto

Este proyecto sigue una arquitectura Cliente-Servidor separada en dos directorios principales:

### 1. Backend (`/backend`)
Desarrollado en **Python + Django** con **Django REST Framework**.
- Funciona como el "Backstage" del negocio.
- **Panel Privado:** El panel nativo de Django sirve como sistema interno para que el administrador pueda cargar productos, actualizar precios, stock y gestionar categorías. 
- **API REST:** Sirve los datos de los productos al frontend.
- **Base de Datos:** Configurado con SQLite para desarrollo rápido (preparado para migrar a PostgreSQL en producción).

### 2. Frontend (`/frontend`)
Desarrollado en **Next.js (App Router)** con **Tailwind CSS**.
- Funciona como la "Vidriera" pública para los clientes.
- Consume la API del backend para mostrar el catálogo actualizado en tiempo real.
- Diseño minimalista, elegante y profesional.
- **Sin Carrito:** Es un catálogo visual. Las compras se derivan automáticamente a WhatsApp con un mensaje pre-armado.

---

## Requisitos Previos

- **Node.js** (v18 o superior)
- **Python** (v3.10 o superior)
- **Git**

---

## Instalación y Ejecución Local

### Paso 1: Levantar el Backend (Puerto 8000)

Abre una terminal y ejecuta los siguientes comandos:

```bash
cd backend
# 1. Crear el entorno virtual
python3 -m venv venv
# 2. Activar el entorno virtual (Mac/Linux)
source venv/bin/activate
# 3. Instalar dependencias
pip install -r requirements.txt
# 4. Aplicar migraciones
python manage.py migrate
# 5. Iniciar el servidor
python manage.py runserver
```

> **Panel de Control:** Puedes ingresar a `http://localhost:8000/admin` usando tu usuario administrador.

### Paso 2: Levantar el Frontend (Puerto 3000)

Abre **otra terminal** y ejecuta:

```bash
cd frontend
# 1. Instalar dependencias
npm install
# 2. Iniciar el servidor de desarrollo
npm run dev
```

> **Catálogo Público:** Ingresa a `http://localhost:3000` para ver la tienda.

---

## Estructura de Datos (Modelos)

- **Usuario:** Administradores del sistema.
- **Categoria:** Ej: Fundas iPhone, Cargadores, etc.
- **Producto:** Guarda el nombre, descripción, precio, stock y estado (Disponible/Sin Stock).
- **ImagenProducto:** Permite tener múltiples fotos por producto.

## Contacto Automático

Los clientes no inician sesión. Cuando ingresan al detalle de un producto y hacen clic en "Consultar por WhatsApp", el sistema lee el nombre del producto y abre automáticamente un chat de WhatsApp con un mensaje pre-armado, facilitando el proceso de venta directa.
