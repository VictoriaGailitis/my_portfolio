# Terminal Portfolio 💻

Минималистичное портфолио в стиле Linux терминала.

## 🚀 Демо

Откройте `index.html` в браузере или разверните на GitHub Pages.

## ✨ Возможности

- **Навигация по файловой системе** — используйте `ls`, `cd`, `cat`
- **Автодополнение** — нажмите Tab для автодополнения
- **История команд** — стрелки ↑↓ для навигации по истории
- **Адаптивный дизайн** — работает на мобильных устройствах

## 📝 Команды

| Команда | Описание |
|---------|----------|
| `help` | Показать справку |
| `ls [dir]` | Содержимое директории |
| `cd [dir]` | Сменить директорию |
| `cat [file]` | Показать содержимое файла |
| `pwd` | Текущая директория |
| `tree [dir]` | Дерево директорий |
| `clear` | Очистить терминал |
| `history` | История команд |
| `neofetch` | Информация о системе |

## 📁 Структура

```
~/
├── about.txt        # Обо мне
├── resume.txt       # Резюме
├── contact.txt      # Контакты
├── projects/        # Проекты
│   ├── web-app.md
│   ├── cli-tool.md
│   └── portfolio.md
└── certificates/    # Сертификаты
    ├── aws-cert.md
    ├── react-cert.md
    └── linux-cert.md
```

## 🛠️ Настройка

1. Отредактируйте `script.js` — измените содержимое файлов в объекте `fileSystem`
2. Настройте цвета в `style.css` через CSS-переменные
3. Замените ссылки на свои профили

## 🌐 Развёртывание на GitHub Pages

1. Создайте репозиторий на GitHub
2. Загрузите файлы:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/username/portfolio.git
   git push -u origin main
   ```
3. Перейдите в Settings → Pages
4. Source: Deploy from a branch → main → / (root)
5. Сохраните и дождитесь развёртывания

## 📄 Лицензия

MIT
