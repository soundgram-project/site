# SoundGram Website (`soundgram-project.github.io/site`)

Официальный лендинг Android-клиента **SoundGram** для GitHub Pages.

## Структура

- `index.html` — семантическая разметка, мета-теги, RU/EN-локализация
- `styles.css` — дизайн-система без тяжёлых фреймворков
- `app.js` — переключатель экранов, интерактивный эмулятор «Моей волны», кривые 5-полосного эквалайзера (`SoundGramAudioFX`), лайтбокс
- `assets/brand/` — иконка приложения и фавиконки
- `assets/screens/` — реальные скриншоты SoundGram с телефона (WebP, очищены от личных данных)
- `.nojekyll` — отключает обработку Jekyll на GitHub Pages

## Деплой на GitHub Pages

1. Создайте или откройте репозиторий `soundgram-project/site`.
2. Запушьте содержимое этой папки в ветку `main`:
   ```bash
   git init
   git add .
   git commit -m "feat: SoundGram website"
   git branch -M main
   git remote add origin https://github.com/soundgram-project/site.git
   git push -u origin main
   ```
3. В **Settings → Pages** выберите **Deploy from a branch** → `main` / `/ (root)`.
4. Сайт откроется по адресу `https://soundgram-project.github.io/site/`.
