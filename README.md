# Ouidah Reads

A small community library app. Members can see the books and borrow one that is available. The librarian can see who has each book in the Django admin.

## Structure

- `backend/` — plain Django (function views, JsonResponse, no auth)
- `frontend/` — React + Vite

## Backend setup

```bash
cd backend
python -m venv venv
source venv/Scripts/activate
pip install django django-cors-headers
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver

Admin: http://127.0.0.1:8000/admin/


## Frontend setup

```bash
cd frontend
npm install
npm run dev
```

Frontend: http://localhost:5174/ (CORS also allows 5173)

## Endpoints

- `GET /api/books/` — list all books
- `POST /api/borrow/` — body `{"member_id": 1, "book_id": 1}`
- Borrow replies: `201 Borrowed`, `400 This book is already on loan`, `404` if member or book is missing, `405` if not POST.

## Test

```bash
cd backend
python manage.py test
```

Link to demo video : (https://drive.google.com/file/d/1FzY08VEMsu8GASgbFbb-ROZJxuktEUur/view?usp=sharing)

## Open questions

- Should members be able to return a book through the app? (currently only the librarian can edit `available` in admin.)
- Can a member borrow more than one book at the same time? (Not specified.)
- Should a member be prevented from borrowing the same book again after returning it? (Not specified.)
- Should deleting a book or member remove its loans? (Currently yes, via CASCADE.)

---

## Technology assistance

AI was used as a coding assistant, following the class style (plain Django function views, `JsonResponse`, `@csrf_ex.

Where AI helped:
- Writing the simple function views, admin registration, React list/borrow UI, and the Django test in the same flat style used in class.
- Explaining how to test responses from curl and from the browser console, and why browser addresses only send GET.

AI prompts that helped:

- Initial brief: "I am starting a new Django + React project called Ouidah Reads. Use the context below from my previous Pulse Fitness project so you don't repeat the same setup mistakes." (followed by environment, working commands, lessons learned, style rules, project spec).
- "Do not write all the files at once. Start with exact setup commands, models.py, admin.py, migrate commands, and what to check before step 2."

What AI got wrong and was changed:
- AI first wrote the borrow rule tests as curl commands in the terminal, but the class requirement is to test every reply from the browser console with fetch. The borrow replies (201, 400, 404) were retested in the browser console using fetch.
- AI set `CORS_ALLOWED_ORIGINS = ["http://localhost:5173"]`, but Vite ran on `http://localhost:5174/`, so the React page showed "Could not load books". Fixed by allowing both 5173 and 5174 in `settings.py`.