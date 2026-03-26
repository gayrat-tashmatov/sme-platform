# Деплой SME Platform Prototype на Vercel

## Быстрый деплой (5 минут)

### 1. Скачай и распакуй архив `sme-platform.zip`

### 2. Создай Git-репозиторий

```bash
cd sme-platform
git init
git add .
git commit -m "Initial commit: SME Platform prototype"
```

### 3. Залей на GitHub

Создай новый репозиторий на GitHub (например, `sme-platform`), затем:

```bash
git remote add origin https://github.com/ТВОЙ_USERNAME/sme-platform.git
git branch -M main
git push -u origin main
```

### 4. Деплой на Vercel

1. Зайди на https://vercel.com
2. Нажми **"Add New Project"**
3. Выбери свой репозиторий `sme-platform`
4. Vercel автоматически определит Next.js — просто нажми **"Deploy"**
5. Через 1-2 минуты получишь URL вида `https://sme-platform-xxx.vercel.app`

### 5. Кастомный домен (опционально)

Если хочешь привязать домен с Hetzner:
1. В Vercel → Settings → Domains → добавь свой домен
2. В DNS Hetzner добавь CNAME запись: `platform` → `cname.vercel-dns.com`
3. Vercel автоматически выпустит SSL

---

## Альтернатива: деплой на Hetzner (Docker)

```bash
# На сервере Hetzner
git clone https://github.com/ТВОЙ_USERNAME/sme-platform.git
cd sme-platform
npm install
npm run build
npm start
```

Или через Docker:

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

```bash
docker build -t sme-platform .
docker run -d -p 3000:3000 sme-platform
```

---

## Структура проекта

```
sme-platform/
├── app/
│   ├── layout.js      # Мета-данные, шрифты
│   └── page.js        # Основной компонент (вся платформа)
├── package.json        # Зависимости (Next.js, React)
├── next.config.js      # Конфигурация Next.js
└── README.md           # Эти инструкции
```

## Что это

Интерактивный прототип Единой цифровой платформы государственной поддержки МСБ Узбекистана, разработанный в рамках подготовки к проекту FINGROW (P511700) Всемирного банка.

**Функционал прототипа:**
- 3 языка (UZ / RU / EN)
- Каталог 6 направлений поддержки
- Таблица популярных услуг со статусами
- Интерактивный e-Adviser (3 шага → рекомендации)
- Статистика МСБ
- Адаптивный дизайн (mobile-friendly)
