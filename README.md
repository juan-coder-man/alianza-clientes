# alianza-clientes

Monorepo de la prueba técnica de Alianza: base de datos MySQL, API Spring Boot y frontend Angular, orquestados con Docker Compose.

## Requisitos

- [Docker Desktop](https://www.docker.com/products/docker-desktop/)

## Ejecución

```bash
copy .env.example .env
docker compose up --build
```

| Servicio | URL |
|----------|-----|
| Frontend | http://localhost:4200 |
| API | http://localhost:8080/api |
| MySQL | localhost:3306 / `alianza_testtecnico` |

Las credenciales por defecto están en `.env.example`. El esquema y los datos de prueba se cargan desde `bd/crear-bd.sql` al crear el volumen por primera vez.

## Estructura

- `bd/` — script SQL de la base `alianza_testtecnico`
- `back/` — API Spring Boot 3 (Java 17)
- `front/` — aplicación Angular 15
