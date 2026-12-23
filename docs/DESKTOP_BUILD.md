# Сборка Desktop-приложения («Коты Башни: Тень и Искра»)

Проект упакован через **Electron + electron-builder** для **Linux** и **Windows**.

Встроенный локальный HTTP-сервер (`127.0.0.1`, случайный свободный порт) запускается автоматически внутри Electron, поэтому:
- все спрайты, фоны и пиксель-арт обработка Canvas работают локально без CORS-ошибок и без интернета;
- сохранения прогресса (`localStorage`) и выбранный язык (RU / EN / ES) сохраняются между запусками;
- клавиша **`F11`** (или **`Alt + Enter`**) включает и выключает полноэкранный режим;
- в оффлайн-режиме озвучка автоматически переключается на встроенный синтез речи браузера/системы и звуковые эффекты *Gobliins*.

## Локальный запуск Desktop-версии

```bash
npm install
npm run desktop:dev
```

## Сборка установщиков

- **Linux** (`.AppImage`, `.deb`, `.tar.gz`):
  ```bash
  npm run desktop:build:linux
  ```
- **Windows** (`NSIS .exe` установщик и `Portable .exe`):
  ```bash
  npm run desktop:build:win
  ```
- **Обе платформы** (Linux + Windows):
  ```bash
  npm run desktop:build:all
  ```

Готовые файлы появятся в папке `release/`.

## Автоматическая сборка через GitHub Actions

В репозитории добавлен workflow `.github/workflows/build-desktop.yml`:
- запустите вручную в разделе **Actions → Build Desktop Apps (Linux & Windows) → Run workflow** или создайте тег вида `v1.0.0`;
- нативные раннеры Ubuntu и Windows соберут готовые **`.AppImage`**, **`.deb`**, **`.tar.gz`** и **`.exe`** (установщик + portable) и прикрепят их как артефакты сборки.

> **Примечание:** для сборки `.exe` под Windows локально из-под Linux может понадобиться Wine (`sudo apt install wine`). Через GitHub Actions нативная сборка под Windows работает сразу без дополнительной настройки.
