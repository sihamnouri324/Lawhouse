Version demandée

Modifications:
- Les textes visibles ont été remis en français.
- La grande modification design est seulement dans la première section: vidéo en background.
- Le reste du site est gardé simple et proche de l'ancien style.
- Backend, routes API, login/register logic: inchangés.

Important pour la vidéo:
- Mettez votre vidéo dans le dossier public.
- Le nom doit être:
  law-video.mp4

Lancement:
Backend:
cd backend-laravel-skeleton
composer install
php artisan key:generate
php artisan migrate:fresh --seed
php artisan serve --host=127.0.0.1 --port=8000

Frontend:
npm install
npm start
