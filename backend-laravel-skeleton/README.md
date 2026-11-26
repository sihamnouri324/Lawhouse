# LawHouse Laravel Backend

This is the real Laravel API backend for the React LawHouse frontend.

## Run

```bash
composer install
copy .env.example .env
php artisan key:generate
php artisan migrate:fresh --seed
php artisan serve
```

API runs on `http://127.0.0.1:8000/api`.

## Demo admin

- Email: `admin@lawhouse.ma`
- Password: `admin123456`

## Notes

- Cache and sessions use file storage, not database tables, to avoid the `lawhouse.cache` error.
- API login/register use Bearer tokens via Laravel Sanctum and do not need CSRF cookies.
- Payment works in demo mode until `STRIPE_SECRET` is added in `.env`.
