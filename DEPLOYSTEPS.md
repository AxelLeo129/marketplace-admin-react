# Pasos a seguir para el despliegue 
## (Bitbucket / DigitalOcean / GoDaddy)

### Habilitar Pipelines en Bitbucket
- Ingresar a `Menu Repositorio -> Pipelines -> Starter Pipeline`
- Continuamos con el botón Commit File. Esto creará un archivo llamado `bitbucket-pipelines.yml` en la raíz del proyecto para configurar el despligue.

### Autenticar Bitbucket con DigitalOcean
- Creamos un SSH ingresando a `Menu Repositorio -> Repository Settings-> Pipelines -> SSH Keys`
- Le damos click a Generate Keys
- Ingresamos al droplet y dentro de la terminal web hacemos lo siguiente:


```bash 
sudo nano ~/.ssh/authorized_keys
```
- Copiamos la public key que generamos en bitbucket y la pegamos en el archivo que abrimos en el droplet, guardamos el archivo.
- Damos permisos al folder y al archivo, reiniciamos el servicio:
```bash 
sudo chmod 700 ~/.ssh
sudo chmod 600 ~/.ssh/authorized_keys
sudo systemctl restart sshd
```
- Pegamos el IP del droplet en el input Host address y hacemos click en el botón Fetch, esto generará un fingerprint.
- Se habilitará el botón Add Host, clickeamos y esto agregará el registro a bitbucket.

### Configurar entornos
- En la siguiente dirección `Menu Repositorio -> Repository Settings-> Pipelines -> Deployments`
#### Variables de entorno
- Si necesitamos guardar variables globales para todos los entornos estos deben ir en la siguiente ruta `Menu Repositorio -> Repository Settings-> Pipelines -> Repository Variables`
- Se configuraron las variables:
    <table>
    <tr>
        <td><strong>SSH_USER</strong></td>
        <td>Nombre del usuario para la autenticación por SSH</td>
    </tr>
    <tr>
        <td><strong>SERVER_IP</strong></td>
        <td>IP del droplet</td>
    </tr>
    </table>

### Archivo bitbucket-pipelines.yml
- Agregamos la configuración que se encuentra en el archivo `bitbucket-pipelines.yml` dentro del mismo repositorio.

### Archivo deploy.sh
- Agregamos la configuración que se encuentra en el archivo `deploy.sh` dentro del mismo repositorio.

### Configuración en el servidor (Droplet):
- Ejecutamos los siguientes comandos en la terminal web para crear el entorno e instalar dependencias manualmente:
```bash 
mkdir -p /var/www/marketplace-fe
cd /var/www/marketplace-fe/
curl -fsSL https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.5/install.sh | bash
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
nvm install 18.20.6
nvm use 18.20.6
```

### Configuración de Nginx:
- Ejecutamos los siguientes comandos en la terminal web del droplet:
```bash 
sudo nano /etc/nginx/sites-available/yoibop
```
- Pegamos el siguiente código:
```nginx
server {
    server_name yoibop.app www.yoibop.app;

    # Configuración para la aplicación React (Frontend)
    location / {
        root /var/www/marketplace-fe/build;  # Ruta donde está la app de React
        index index.html;
        try_files $uri /index.html;
    }

    # Configuración para servir archivos estáticos de React (CSS, JS, imágenes)
    location /static/ {
        root /var/www/marketplace-fe/build;
        expires 1y;
        add_header Cache-Control "public, max-age=31536000, immutable";
    }

    # Optimización de archivos de React (para evitar errores de enrutamiento)
    location ~* \.(?:ico|css|js|gif|jpe?g|png|woff2?|eot|ttf|svg)$ {
        root /var/www/marketplace-fe/build;
        expires max;
        log_not_found off;
    }

    # Redireccionar errores 404 del frontend a index.html (React)
    error_page 404 /index.html;

    # Configuración SSL con Sectigo
    listen 443 ssl; 
    ssl_certificate /etc/nginx/ssl/fullchain.crt;  # Certificado combinado (tu dominio + intermedios)
    ssl_certificate_key /etc/nginx/ssl/yoibop.app.key;  # Clave privada generada al solicitar el SSL

    # Seguridad y protocolos recomendados
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;

    # Mejoras de seguridad
    ssl_session_cache shared:SSL:10m;
    ssl_session_timeout 10m;
    ssl_stapling on;
    ssl_stapling_verify on;
    resolver 8.8.8.8 8.8.4.4 valid=300s;
    resolver_timeout 5s;
}
```
- Seguimos ejecutando:
```bash 
sudo mkdir -p /etc/nginx/sites-available
sudo mkdir -p /etc/nginx/sites-enabled
sudo apt update
sudo apt install -y nginx
sudo nano /etc/nginx/sites-available/yoibop
sudo ln -s /etc/nginx/sites-available/yoibop /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```
### Ejecutamos el Pipeline:
- Hacemos push a la rama respectiva y así se ejecutaran los archivos respectivos para poner el proyecto en uso.


### Referencias:
 - [Entrega continua con Bitbucket pipelines, Digital Ocean y Laravel](https://dev.to/emmanuelbarturen/entrega-continua-con-bitbucket-pipelines-digital-ocean-y-laravel-55a2)
 - [godaddy digitalocean (Español](https://www.youtube.com/watch?v=hkvad89FKNA)