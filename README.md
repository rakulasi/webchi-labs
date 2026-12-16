# Bilig OS · ЛР4 · REST API

Рак Андрей Кириллович, ИБМ3-54Б. [Отчёт](lab4-creperie-api/ЛР4_Рак_ИБМ3-54Б.pdf) · [Postman](lab4-creperie-api/Bilig_OS_crepes.postman_collection.json)

Из корня ветки на Linux с Node.js 24 выполни

```bash
cd lab4-creperie-api
npm ci
npm test
npm start
```

[Меню](http://localhost:3000/) и [API](http://localhost:3000/crepes) обслуживает Express. В public находится сборка [ЛР6](https://github.com/rakulasi/webchi-labs/tree/lab6-creperie-fetch). Для проверки в Postman выполняй запросы по порядку. Новый id сохраняется после POST. Покажи GET с title, POST, GET по id, PATCH и DELETE. Файл src/data/crepes.json сохраняет изменения. Тесты npm test работают с копией.
