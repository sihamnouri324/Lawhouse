نسخة Design Professionnel

شنو تبدل:
- تبدل غير design ديال React frontend.
- backend بقى كيفما هو.
- API routes والـ login/register logic بقاو نفسهم.
- زدت CSS professionnel و animations خفيفة.
- حسنت صفحات connexion و inscription بصرياً بلا تغيير الخدمة.

تشغيل:
Backend:
cd backend-laravel-skeleton
composer install
php artisan key:generate
php artisan migrate:fresh --seed
php artisan serve --host=127.0.0.1 --port=8000

Frontend:
npm install
npm start
