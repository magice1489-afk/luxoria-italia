# 🍝 LUXORIA ITALIA — Доставка итальянской еды

Веб-приложение для доставки итальянской кухни (паста, пицца, ризотто и др.).

## 🚀 Деплой на Render

### Шаг 1: Загрузите код в GitHub

1. Создайте новый репозиторий на [GitHub](https://github.com/)
2. Загрузите код:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/ВАШ_НИК/luxoria-italia.git
git push -u origin main
```

### Шаг 2: Создайте сервис на Render

1. Войдите в [Render Dashboard](https://dashboard.render.com/)
2. Нажмите **New +** → **Web Service**
3. Подключите ваш GitHub репозиторий
4. Заполните настройки:

| Параметр | Значение |
|----------|----------|
| **Name** | luxoria-italia |
| **Region** | Frankfurt (Germany) или ближайший |
| **Branch** | main |
| **Root Directory** | (оставьте пустым) |
| **Runtime** | Node |
| **Build Command** | `npm install` |
| **Start Command** | `node server.js` |

5. Выберите **Free** тариф
6. Нажмите **Create Web Service**

### Шаг 3: Готово!

Через 2-5 минут приложение будет доступно по URL вида:
```
https://luxoria-italia.onrender.com
```

Этот URL можно открывать с любых устройств — компьютеров, телефонов, планшетов.

---

## 📁 Структура проекта

```
golubchiki/
├── server.js          # Основной сервер Express
├── package.json       # Зависимости и скрипты
├── render.yaml        # Конфигурация для Render
├── .gitignore         # Игнорируемые файлы
├── public/
│   ├── index.html     # Фронтенд
│   ├── css/styles.css # Стили
│   ├── js/main.js     # Клиентский JS
│   └── images/        # Изображения блюд
└── README.md          # Этот файл
```

---

## 🛠 Локальный запуск

```bash
npm install
npm start
```

Откройте http://localhost:3000

---

## 📡 API Endpoints

| Метод | Путь | Описание |
|-------|------|----------|
| GET | `/api/menu` | Получить всё меню |
| GET | `/api/menu/:category/:id` | Получить блюдо по ID |
| POST | `/api/order` | Создать заказ |
| GET | `/api/order/:id` | Получить заказ по ID |
| GET | `/api/orders` | Получить все заказы (admin) |
| PATCH | `/api/order/:id/status` | Обновить статус заказа |

---

## ⚠️ Важно

- На бесплатном тарифе Render сервис "засыпает" после 15 минут бездействия
- Первый запрос после простоя может занять 30-50 секунд
- Данные заказов хранятся в памяти и сбрасываются при перезапуске

Для продакшена рекомендуется подключить базу данных (PostgreSQL/Redis).
