# UNAGI_ids

Proyecto full stack con **PostgreSQL**, **Backend en Node.js** y **Frontend estático**.

El proyecto está preparado para ejecutarse de dos maneras:

* **Modo desarrollo (recomendado)**: base de datos en Docker, backend y frontend en local.
* **Modo Docker completo**: todo corriendo en contenedores.

---

## 📋 Requisitos previos

Asegurarse de tener instalado:

* Node.js >= 18
* npm
* Docker
* Docker Compose
* make

---

## ⚙️ Variables de entorno

El backend requiere un archivo `.env` dentro de la carpeta `Backend/`.

Crear el archivo a partir del ejemplo:

```
Backend/.env.example → Backend/.env
```

Ejemplo de configuración para **desarrollo local**:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=unagi
```

En modo Docker, el backend utiliza el hostname db definido en docker-compose.yml.

---

## 🚀 Instalación

Clonar el repositorio:

```bash
git clone https://github.com/Abbiecis-vero1/UNAGI_ids.git
cd UNAGI_ids
```

Instalar dependencias del backend:

```bash
make install
```

---

## ▶️ Ejecución del proyecto

### 🧪 Desarrollo (recomendado)

En este modo:

* 🐘 Base de datos corre en Docker
* 🧠 Backend corre en local (Node.js, hot reload)
* 🎨 Frontend corre en local

1. Levantar la base de datos:
```bash
make db
```
2. Levantar el backend:
```bash
make backend
```
3. En otra terminal, levantar el frontend:
```bash
make frontend
```

Servicios disponibles:

* Backend → [http://localhost:3000](http://localhost:3000)
* Frontend → [http://localhost:8080](http://localhost:8080)

> ⚠️ Requiere tener **Docker** y **Node.js** instalados.

---

### 🐳 Todo con Docker

Ejecuta base de datos, backend y frontend completamente en contenedores.

```bash
make docker
```

Servicios disponibles:

* Backend → [http://localhost:3000](http://localhost:3000)
* Frontend → [http://localhost:8080](http://localhost:8080)

---

## 🧰 Comandos útiles (Makefile)

* `make install` → instala dependencias del backend
* `make dev` → DB en Docker + backend y frontend en local
* `make db` → levanta la base de datos PostgreSQL
* `make backend` → ejecuta el backend local
* `make frontend` → ejecuta el frontend local
* `make run-docker` → levanta servicios definidos en docker-compose
* `make stop` → detiene los contenedores

---
## 🎥 Demo del proyecto
[Ver video demostración](https://youtu.be/2FVy1Zp36qQ)


