FROM php:8.3-apache
RUN docker-php-ext-install pdo_mysql
COPY public/ /var/www/html/
RUN mkdir -p /var/www/html/uploads && chown -R www-data:www-data /var/www/html/uploads
