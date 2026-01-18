# Configuración de MongoDB

Este documento explica cómo configurar MongoDB para el servicio de catálogo.

## Opción 1: MongoDB Local

### Instalación en macOS (usando Homebrew)

```bash
# Instalar MongoDB
brew tap mongodb/brew
brew install mongodb-community

# Iniciar MongoDB como servicio
brew services start mongodb-community

# O iniciar manualmente
mongod --config /usr/local/etc/mongod.conf
```

### Instalación en macOS (usando MongoDB Atlas)

Si prefieres usar MongoDB Atlas (nube), puedes crear una cuenta gratuita y usar la conexión remota.

### Verificar que MongoDB está corriendo

```bash
# Verificar si MongoDB está corriendo
ps aux | grep mongod

# O intentar conectarse
mongosh mongodb://localhost:27017
```

### Configuración en .env

```env
MONGODB_URI=mongodb://localhost:27017/catalog-service
```

## Opción 2: MongoDB Atlas (Recomendado para desarrollo rápido)

1. Crear una cuenta gratuita en [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Crear un clúster gratuito
3. Obtener la cadena de conexión
4. Configurar en `.env`:

```env
MONGODB_URI=mongodb+srv://usuario:password@cluster.mongodb.net/catalog-service?retryWrites=true&w=majority
```

## Opción 3: Docker (Recomendado para desarrollo)

### Usando Docker Compose

Crea un archivo `docker-compose.yml` en la raíz del proyecto:

```yaml
version: '3.8'

services:
  mongodb:
    image: mongo:7
    container_name: catalog-mongodb
    restart: always
    ports:
      - "27017:27017"
    environment:
      MONGO_INITDB_DATABASE: catalog-service
    volumes:
      - mongodb-data:/data/db

volumes:
  mongodb-data:
```

Luego ejecuta:

```bash
docker-compose up -d
```

### Usando Docker directamente

```bash
docker run -d \
  --name catalog-mongodb \
  -p 27017:27017 \
  -v mongodb-data:/data/db \
  mongo:7
```

## Solución de Problemas

### Error: `ECONNREFUSED 127.0.0.1:27017`

Este error indica que MongoDB no está corriendo o no está escuchando en el puerto 27017.

**Soluciones:**

1. **Verificar que MongoDB está corriendo:**
   ```bash
   # macOS con Homebrew
   brew services list
   brew services start mongodb-community
   
   # Linux
   sudo systemctl status mongod
   sudo systemctl start mongod
   ```

2. **Verificar el puerto:**
   ```bash
   lsof -i :27017
   ```

3. **Verificar la configuración en `.env`:**
   Asegúrate de que `MONGODB_URI` apunta al servidor correcto.

4. **Usar MongoDB Atlas (nube):**
   Si no puedes instalar MongoDB localmente, usa MongoDB Atlas que es gratuito.

### Verificar conexión

```bash
# Probar conexión local
mongosh mongodb://localhost:27017/catalog-service

# O con MongoDB Compass (GUI)
# Descargar desde: https://www.mongodb.com/products/compass
```

## Configuración Recomendada

Para desarrollo, recomendamos usar MongoDB Atlas o Docker Compose ya que son más fáciles de configurar.

Para producción, usa MongoDB Atlas o un servidor MongoDB dedicado con la configuración de seguridad adecuada.
