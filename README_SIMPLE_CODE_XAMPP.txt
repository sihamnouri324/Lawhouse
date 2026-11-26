نسخة Simple Code

شنو تبدل:
- AuthController و LawyerController و AppointmentController ولات مكتوبة بطريقة سهلة.
- استعملت DB::table بحال المثال اللي عطيتيني.
- خليت نفس routes ديال API.
- خليت XAMPP MySQL config.
- تصلح مشكل Class "files" does not exist.

طريقة التشغيل:

1) شعل XAMPP:
   Apache ON
   MySQL ON

2) صايب database:
   lawhouse

3) Backend:
   cd backend-laravel-skeleton
   composer install
   php artisan key:generate
   php artisan migrate:fresh --seed
   php artisan serve --host=127.0.0.1 --port=8000

4) Test:
   http://127.0.0.1:8000/api/lawyers

5) Frontend:
   npm install
   npm start
