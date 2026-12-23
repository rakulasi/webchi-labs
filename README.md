# Bilig OS · операционный учёт креперии

Рак Андрей Кириллович, ИБМ3-54Б · МГТУ им. Н. Э. Баумана · РИП

В меню сотрудник выбирает блюдо, смотрит состав, потери, себестоимость и цену продажи. В итоговой версии меню хранится в JSON на сервере Express. Клиент собран Vite и обращается к API через Fetch.

[Методические указания](https://github.com/iu5git/JavaScript) · [РПЗ](report/расчетно-пояснительная.docx) · [Защита](DEFENSE.md) · [Что проверено](CHECKS.md)

## Быстрый запуск на Linux

Нужны Node.js 24 LTS с npm, Python 3 и современный браузер. Команды для основной ветки. После обновления репозитория запусти из терминала:

```bash
cd ~/Projects/webchi-labs/lab4-creperie-api
npm ci
npm test
npm start
```

[Открыть Bilig OS](http://localhost:3000/) · [Открыть JSON](http://localhost:3000/crepes). Этого сервера достаточно для показа ЛР4 и ЛР6. Данные в `src/data/crepes.json` сохраняются после перезапуска. Удаляй только свои тестовые записи.

## Структура

| Работа | Каталог и отчёт | Ветка для защиты |
|---|---|---|
| 1 · HTML и CSS | [lab1-creperie-calc](lab1-creperie-calc/) | [lab1-creperie-calc-html-css](https://github.com/rakulasi/webchi-labs/tree/lab1-creperie-calc-html-css) |
| 2 · Калькулятор JS | [lab2-creperie-calc](lab2-creperie-calc/) | [lab2-creperie-calc-js](https://github.com/rakulasi/webchi-labs/tree/lab2-creperie-calc-js) |
| 3 · Меню, mock и Bootstrap | [lab3-creperie-tech-cards](lab3-creperie-tech-cards/) | [lab3-creperie-tech-cards](https://github.com/rakulasi/webchi-labs/tree/lab3-creperie-tech-cards) |
| 4 · REST API и готовая сборка | [lab4-creperie-api](lab4-creperie-api/) | [lab4-creperie-api](https://github.com/rakulasi/webchi-labs/tree/lab4-creperie-api) |
| 5 · XMLHttpRequest | [lab5-creperie-xhr](lab5-creperie-xhr/) | [lab5-creperie-xhr](https://github.com/rakulasi/webchi-labs/tree/lab5-creperie-xhr) |
| 6 · Fetch и Vite | [lab6-creperie-fetch](lab6-creperie-fetch/) | [lab6-creperie-fetch](https://github.com/rakulasi/webchi-labs/tree/lab6-creperie-fetch) |
| ДЗ · 2.10, 3.4, 3.3 и Three.js | [Отчёт](report/ДЗ_Рак_ИБМ3-54Б.pdf) | [hw-creperie](https://github.com/rakulasi/webchi-labs/tree/hw-creperie) |
| Дополнительное · VK API | [extra-creperie-vk-chats](extra-creperie-vk-chats/) | [extra-creperie-vk-chats](https://github.com/rakulasi/webchi-labs/tree/extra-creperie-vk-chats) |

Ветки с прежними номерами сохранены для истории. Резерв исходной main — [backup/pre-rip-20261216](https://github.com/rakulasi/webchi-labs/tree/backup/pre-rip-20261216). Исходная реализация Fetch сохранена в [lab7-creperie-fetch](https://github.com/rakulasi/webchi-labs/tree/lab7-creperie-fetch).

## ЛР1–3

Один сервер из корня main. Запускай на своём компьютере только на loopback, особенно если настроен локальный VK.

```bash
cd ~/Projects/webchi-labs
npm ci --prefix lab3-creperie-tech-cards
python3 -m http.server 5500 --bind 127.0.0.1
```

Открыть [ЛР1](http://127.0.0.1:5500/lab1-creperie-calc/calculator.html), [ЛР2](http://127.0.0.1:5500/lab2-creperie-calc/calculator.html) или [ЛР3](http://127.0.0.1:5500/lab3-creperie-tech-cards/). Для переключения на другой сервер на порту 5500 останови этот через Ctrl+C.

## ЛР4 и ЛР5

Оставь Express на порту 3000. Для проверки API импортируй [коллекцию Postman](lab4-creperie-api/Bilig_OS_crepes.postman_collection.json) и выполняй запросы по порядку. POST сохраняет новый id для GET, PATCH и DELETE. В отдельном терминале запусти XHR-клиент.

```bash
cd ~/Projects/webchi-labs/lab5-creperie-xhr
npm ci
python3 -m http.server 5500 --bind 127.0.0.1
```

Открой [ЛР5](http://127.0.0.1:5500/). Сначала воспроизведи статус 0. Для обязательного показа включи CORS Unblock в отдельном профиле только на время локальной демонстрации, повтори фильтрацию и отключи расширение. Для JSON и DELETE нужен ответ на OPTIONS с разрешением методов и заголовка Content-Type. Не подменяй статусы ошибок сервера. В форме ЛР5 сохранение отсутствует по заданию.

## ЛР6

Для разработки при работающем API — `npm ci` и `npm run dev` в lab6-creperie-fetch. Прокси Vite используется только в режиме разработки. Для защиты открывай порт 3000. При изменении исходников повтори сборку из main.

```bash
cd ~/Projects/webchi-labs
npm ci --prefix lab6-creperie-fetch
npm run build --prefix lab6-creperie-fetch
cp -a lab6-creperie-fetch/dist/. lab4-creperie-api/public/
npm test --prefix lab4-creperie-api
```

Проверь результат командой `diff -qr lab6-creperie-fetch/dist lab4-creperie-api/public`. При изменении хеша старые файлы могут остаться в public. Сверь имена с index.html перед публикацией. Ветка ЛР6 содержит исходники и фото, каталог dist исключён. Ветка ЛР4 содержит public со сборкой.

## Домашнее задание

Отдельное рабочее дерево сохраняет текущую ветку и локальные файлы. Команду worktree add выполни один раз при свободном каталоге назначения.

```bash
cd ~/Projects/webchi-labs
git fetch origin
git worktree add --detach ../webchi-hw origin/hw-creperie
cd ../webchi-hw/hw-creperie
npm ci
npm test
python3 -m http.server 5501 --bind 127.0.0.1
```

[Открыть ДЗ](http://127.0.0.1:5501/) → «Креп сахар-масло» → «Техкарта». Ниже фото доступны 3D-модель, проверка меток и переключатель «Структура / Сырьё». Раскрой блок «Сортировка букв и слов» для 3.4.

## Дополнительное задание VK

```bash
cd ~/Projects/webchi-labs/extra-creperie-vk-chats
npm ci
cp -n modules/consts.example.js modules/consts.js
git check-ignore modules/consts.js
```

Впиши локально ключ тестового сообщества с доступом к сообщениям. Запусти `python3 -m http.server 5502 --bind 127.0.0.1` и открой [чаты](http://127.0.0.1:5502/). При блокировке CORS используй изолированный профиль для демонстрации. Клиентский ключ виден в браузере и URL запроса. Не публикуй модуль, сетевой журнал или снимки адреса с токеном.
