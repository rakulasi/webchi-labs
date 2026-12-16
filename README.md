# Bilig OS · ЛР6 · Fetch и Vite

Рак Андрей Кириллович, ИБМ3-54Б. [Отчёт](lab6-creperie-fetch/ЛР6_Рак_ИБМ3-54Б.pdf) · [Сервер с готовой сборкой](https://github.com/rakulasi/webchi-labs/tree/lab4-creperie-api)

Из корня ветки на Linux с Node.js 24 выполни

```bash
cd lab6-creperie-fetch
npm ci
npm run build
```

Для разработки запусти npm run dev при работающем API на 3000. Каталог public этой ветки содержит исходные фотографии. Vite помещает результат в dist, который исключён из Git. Содержимое dist размещается в lab4-creperie-api/public ветки ЛР4.

Для защиты запусти npm start из установленной ЛР4. Открой [сборку](http://localhost:3000/) без расширений. Покажи в Sources один JS-бандл, в Network — fetch, затем фильтрацию, добавление, изменение и удаление тестового блюда.
