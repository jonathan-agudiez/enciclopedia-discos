# Enciclopedia de discos (CRUD con fetch + Context)

Este proyecto adapta la enciclopedia de discos para trabajar con **json-server** usando **fetch**, siguiendo el estilo de la práctica (hook `useAPI`, Context + hook personalizado, formularios controlados, async/await, try/catch).

## 1) Instalación
```bash
npm install
```

## 2) Arrancar la API (json-server)
En una terminal:
```bash
npm run api
```
La API queda en:
- `http://localhost:3000/discos`

> La base de datos está en `src/components/json/discos.json`.

## 3) Arrancar React (Vite)
En otra terminal:
```bash
npm run dev
```

## Opcional: levantar API + React a la vez
```bash
npm run dev:all
```

## Rutas
- `/` inicio
- `/insertar` crear disco
- `/listar` listar / filtrar / borrar
- `/discos/:id` detalle
- `/discos/editar/:id` editar

## Notas rápidas
- Se muestra un estado de **cargando** y **error** desde `useAPI`.
- Tras crear / editar / borrar se actualiza el estado local del contexto.
