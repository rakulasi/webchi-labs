# Bilig OS · дополнительное задание VK API

Рак Андрей Кириллович, ИБМ3-54Б. [Отчёт](extra-creperie-vk-chats/Доп_ВК_Рак_ИБМ3-54Б.pdf)

```bash
cd extra-creperie-vk-chats
npm ci
cp -n modules/consts.example.js modules/consts.js
git check-ignore modules/consts.js
python3 -m http.server 5502 --bind 127.0.0.1
```

Заполни только локальный modules/consts.js ключом тестового сообщества с доступом к сообщениям. [Открой чаты](http://127.0.0.1:5502/). Список и фильтр обслуживает messages.getConversations, отдельную беседу — messages.getConversationsById. При ограничении CORS используй изолированный профиль для локального показа. Не публикуй ключ, полные URL запросов и сетевые журналы.
