const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const http = require('http');
const { Server } = require('socket.io');

const rest = require('./rest');
const store = require('./store');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;

// === НАСТРОЙКА ИСТОРИИ СООБЩЕНИЙ ===
const messageHistory = []; // Массив для хранения истории в RAM
const MAX_HISTORY = 10;    // Лимит сообщений (N из задания)

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    try {
        const recipes = store.getAll();
        res.render('index', { recipes: recipes });
    } catch (err) {
        res.status(500).send("Ошибка при загрузке данных: " + err.message);
    }
});

app.get('/chat', (req, res) => {
    res.render('chat');
});

app.get('/items', rest.getAllItems);
app.get('/items/:id', rest.getItemById);
app.post('/items', rest.createItem);
app.put('/items/:id', rest.updateItem);
app.delete('/items/:id', rest.deleteItem);


// === РАБОТА С WEBSOCKET ===
io.on('connection', (socket) => {
    console.log('Новое подключение');

    socket.on('set username', (username) => {
        socket.username = username;

        socket.emit('load history', messageHistory);

        socket.broadcast.emit('user joined', { username: username });
    });

    socket.on('chat message', (msg) => {
        const messageData = {
            username: socket.username || 'Аноним',
            text: msg
        };

        messageHistory.push(messageData);

        if (messageHistory.length > MAX_HISTORY) {
            messageHistory.shift();
        }

        io.emit('chat message', messageData);
    });

    socket.on('disconnect', () => {
        if (socket.username) {
            socket.broadcast.emit('chat message', { 
                username: 'System', 
                text: `${socket.username} покинул чат` 
            });
        }
    });
});

server.listen(PORT, () => {
    console.log(`Сервер запущен на порту ${PORT}`);
});
