FROM nginx:alpine
WORKDIR /app
COPY . /usr/share/nginx/html
COPY IMG_0548.JPG /usr/share/nginx/html/
COPY nginx.conf /etc/nginx/nginx.conf 
EXPOSE 80 
CMD ["nginx", "-g", "daemon off;"]

