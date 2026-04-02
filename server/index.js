const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// Меню (хранится в памяти)
const menu = {
  pasta: [
    {
      id: 'pasta-1',
      name: 'Truffle Tagliatelle',
      description: 'Тальятелле, сливочный соус, трюфель, пармезан',
      price: 1290,
      image: '/images/pasta-1.jpg'
    },
    {
      id: 'pasta-2',
      name: 'Carbonara Classica',
      description: 'Спагетти, гуанчиале, яйца, пармезан, черный перец',
      price: 890,
      image: 'https://picsum.photos/seed/pasta2/800/600'
    },
    {
      id: 'pasta-3',
      name: 'Seafood Linguine',
      description: 'Лингвини, креветки, мидии, чеснок, белое вино',
      price: 1390,
      image: 'https://picsum.photos/seed/pasta3/800/600'
    }
  ],
  pizza: [
    {
      id: 'pizza-1',
      name: 'Pizza Burrata',
      description: 'Тесто, томатный соус, буррата, базилик',
      price: 1190,
      image: 'https://picsum.photos/seed/pizza1/800/600'
    },
    {
      id: 'pizza-2',
      name: 'Prosciutto e Rucola',
      description: 'Прошутто, руккола, пармезан, томаты',
      price: 1090,
      image: 'https://picsum.photos/seed/pizza2/800/600'
    },
    {
      id: 'pizza-3',
      name: 'Quattro Formaggi',
      description: 'Моцарелла, горгонзола, пармезан, дорблю',
      price: 990,
      image: 'https://picsum.photos/seed/pizza3/800/600'
    }
  ],
  risotto: [
    {
      id: 'risotto-1',
      name: 'Risotto al Tartufo',
      description: 'Рис арборио, трюфель, сливки, пармезан',
      price: 1290,
      image: 'https://picsum.photos/seed/risotto1/800/600'
    },
    {
      id: 'risotto-2',
      name: 'Seafood Risotto',
      description: 'Рис, морепродукты, чеснок, белое вино',
      price: 1390,
      image: 'https://picsum.photos/seed/risotto2/800/600'
    }
  ],
  appetizers: [
    {
      id: 'appetizer-1',
      name: 'Burrata con Pomodori',
      description: 'Буррата, томаты, оливковое масло',
      price: 790,
      image: 'https://picsum.photos/seed/appetizer1/800/600'
    },
    {
      id: 'appetizer-2',
      name: 'Carpaccio di Manzo',
      description: 'Говядина, пармезан, руккола, оливковое масло',
      price: 990,
      image: 'https://picsum.photos/seed/appetizer2/800/600'
    }
  ],
  desserts: [
    {
      id: 'dessert-1',
      name: 'Tiramisu Classico',
      description: 'Маскарпоне, кофе, савоярди, какао',
      price: 590,
      image: 'https://picsum.photos/seed/dessert1/800/600'
    },
    {
      id: 'dessert-2',
      name: 'Panna Cotta',
      description: 'Сливки, ваниль, ягодный соус',
      price: 490,
      image: 'https://picsum.photos/seed/dessert2/800/600'
    },
    {
      id: 'dessert-3',
      name: 'Chocolate Fondant',
      description: 'Темный шоколад, сливочное масло, сахар',
      price: 690,
      image: 'https://picsum.photos/seed/dessert3/800/600'
    }
  ]
};

// Хранение заказов в памяти
const orders = [];
let orderId = 1000;

// API: Получить меню
app.get('/api/menu', (req, res) => {
  res.json(menu);
});

// API: Создать заказ
app.post('/api/order', (req, res) => {
  const { items, total, customer, deliveryAddress, deliveryTime, paymentMethod } = req.body;

  if (!items || items.length === 0) {
    return res.status(400).json({ error: 'Корзина пуста' });
  }

  if (!customer || !customer.name || !customer.phone) {
    return res.status(400).json({ error: 'Необходимо указать имя и телефон' });
  }

  const newOrder = {
    id: ++orderId,
    items,
    total,
    customer,
    deliveryAddress,
    deliveryTime,
    paymentMethod,
    status: 'pending',
    createdAt: new Date().toISOString()
  };

  orders.push(newOrder);

  console.log(`Новый заказ #${newOrder.id}:`, newOrder);

  res.status(201).json({
    success: true,
    orderId: newOrder.id,
    message: 'Заказ успешно оформлен'
  });
});

// API: Получить статус заказа (для демонстрации)
app.get('/api/order/:id', (req, res) => {
  const order = orders.find(o => o.id === parseInt(req.params.id));
  if (!order) {
    return res.status(404).json({ error: 'Заказ не найден' });
  }
  res.json(order);
});

// Главная страница
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

app.listen(PORT, () => {
  console.log(`\n🍝 LUXORIA ITALIA сервер запущен`);
  console.log(`📍 Порт: ${PORT}`);
  console.log(`🌐 http://localhost:${PORT}\n`);
});
