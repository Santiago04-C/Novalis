FROM nginx:alpine

# Copiar archivos estáticos al directorio de Nginx
COPY . /usr/share/nginx/html

# Exponer el puerto 80
EXPOSE 80

# Comando por defecto (Nginx en foreground)
CMD ["nginx", "-g", "daemon off;"]
