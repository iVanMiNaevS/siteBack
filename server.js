
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

app.use(cors({ origin: '*' }));
app.use(express.json());

app.use('/images', express.static(path.join(__dirname, 'images')));

app.use(express.static(path.join(__dirname, '../front')));

const products = [
    {
        id: 1,
        name: 'Кроссовки Nike Air',
        price: 8990,
        category: 'sneakers',
        inStock: true,
        image: '/images/force.jpg',
        description: 'Стильные и комфортные кроссовки Nike Air.',
        fullDescription: 'Кроссовки Nike Air - это идеальное сочетание стиля и комфорта.',
        characteristics: [
            'Материал: текстиль, искусственная кожа',
            'Подошва: резина',
            'Сезон: всесезонные',
            'Цвет: белый'
        ]
    },
    {
        id: 2,
        name: 'Ботинки Timberland',
        price: 15990,
        category: 'boots',
        inStock: true,
        image: '/images/tim (2).jpg',
        description: 'Классические желтые ботинки Timberland.',
        fullDescription: 'Легендарные ботинки Timberland - символ качества и стиля.',
        characteristics: [
            'Материал: натуральная кожа',
            'Подошва: резина с протектором',
            'Сезон: осень-зима',
            'Цвет: желтый'
        ]
    },
    {
        id: 3,
        name: 'Туфли Gucci',
        price: 45990,
        category: 'shoes',
        inStock: false,
        image: '/images/guc.jpg',
        description: 'Элегантные туфли Gucci из натуральной кожи.',
        fullDescription: 'Дизайнерские туфли Gucci воплощают итальянскую элегантность.',
        characteristics: [
            'Материал: натуральная кожа',
            'Подошва: кожа',
            'Сезон: весна-лето',
            'Цвет: черный'
        ]
    },
    {
        id: 4,
        name: 'Кеды Converse',
        price: 5990,
        category: 'sneakers',
        inStock: true,
        image: '/images/conv.jpg',
        description: 'Классические кеды Converse Chuck Taylor.',
        fullDescription: 'Converse Chuck Taylor - это икона стиля.',
        characteristics: [
            'Материал: текстиль',
            'Подошва: резина',
            'Сезон: всесезонные',
            'Цвет: черный'
        ]
    },
    {
        id: 5,
        name: 'Сапоги женские',
        price: 8990,
        category: 'boots',
        inStock: true,
        image: '/images/sap.jpg',
        description: 'Элегантные женские сапоги на каблуке.',
        fullDescription: 'Женские сапоги из натуральной замши на устойчивом каблуке.',
        characteristics: [
            'Материал: замша',
            'Подошва: полиуретан',
            'Сезон: осень-зима',
            'Цвет: черный',
            'Высота каблука: 7 см'
        ]
    },
    {
        id: 6,
        name: 'Сандалии',
        price: 3990,
        category: 'sandals',
        inStock: true,
        image: '/images/san.jpg',
        description: 'Легкие и удобные сандалии для летнего отдыха.',
        fullDescription: 'Летние сандалии из натуральной кожи с анатомической стелькой.',
        characteristics: [
            'Материал: натуральная кожа',
            'Подошва: резина',
            'Сезон: лето',
            'Цвет: черный'
        ]
    }
];

let users = [
    {
        id: 1,
        name: 'Иван',
        email: 'ivan@mail.ru',
        password: '123456',
        cart: [],
        favorites: []
    }
];

app.get('/api/products', (req, res) => {
    res.json(products);
});

app.get('/api/products/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) {
        return res.status(404).json({ message: 'Товар не найден' });
    }
    res.json(product);
});

app.post('/api/login', (req, res) => {
    const { email, password } = req.body;

    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        const { password, ...userWithoutPassword } = user;
        res.json(userWithoutPassword);
    } else {
        res.status(401).json({ message: 'Неправильный email или пароль' });
    }
});

app.post('/api/register', (req, res) => {
    const { name, email, password } = req.body;

    const existingUser = users.find(u => u.email === email);

    if (existingUser) {
        return res.status(400).json({ message: 'Пользователь уже существует' });
    }

    const newUser = {
        id: users.length + 1,
        name,
        email,
        password,
        cart: [],
        favorites: []
    };

    users.push(newUser);

    const { password: pwd, ...userWithoutPassword } = newUser;
    res.json(userWithoutPassword);
});

app.post('/api/cart/add', (req, res) => {
    const { userId, productId } = req.body;

    const user = users.find(u => u.id === userId);
    const product = products.find(p => p.id === productId);

    if (user && product) {
        user.cart.push(product);
        res.json({ message: 'Товар добавлен в корзину', cart: user.cart });
    } else {
        res.status(404).json({ message: 'Пользователь или товар не найден' });
    }
});

app.post('/api/cart/remove', (req, res) => {
    const { userId, productId } = req.body;

    const user = users.find(u => u.id === userId);

    if (user) {
        user.cart = user.cart.filter(item => item.id !== productId);
        res.json({ message: 'Товар удален из корзины', cart: user.cart });
    } else {
        res.status(404).json({ message: 'Пользователь не найден' });
    }
});

app.post('/api/favorites/add', (req, res) => {
    const { userId, productId } = req.body;

    const user = users.find(u => u.id === userId);
    const product = products.find(p => p.id === productId);

    if (user && product) {
        if (!user.favorites.some(f => f.id === productId)) {
            user.favorites.push(product);
        }
        res.json({ message: 'Товар добавлен в избранное', favorites: user.favorites });
    } else {
        res.status(404).json({ message: 'Пользователь или товар не найден' });
    }
});

app.post('/api/favorites/remove', (req, res) => {
    const { userId, productId } = req.body;

    const user = users.find(u => u.id === userId);

    if (user) {
        user.favorites = user.favorites.filter(item => item.id !== productId);
        res.json({ message: 'Товар удален из избранного', favorites: user.favorites });
    } else {
        res.status(404).json({ message: 'Пользователь не найден' });
    }
});


const PORT = 3000;
app.listen(PORT, () => {
    console.log('┌─────────────────────────────────────────┐');
    console.log('│   СЕРВЕР ЗАПУЩЕН!                     │');
    console.log('├─────────────────────────────────────────┤');
    console.log('│   Товаров: ' + products.length + '                             │');
    console.log('│   Пользователей: ' + users.length + '                           │');
    console.log('├─────────────────────────────────────────┤');
    console.log('│   Сайт: http://localhost:' + PORT + '                  │');
    console.log('│   Фото: ' + 'C:/Users/Administrator/OneDrive/Desktop/обувь/сайт/images');
    console.log('└─────────────────────────────────────────┘');
});