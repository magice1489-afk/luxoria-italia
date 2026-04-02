const express = require('express');
const cors = require('cors');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ========================================
// Database (in-memory for now)
// ========================================
const menuData = {
  pasta: [
    {
      id: 'pasta-1',
      name: 'Truffle Tagliatelle',
      description: 'Тальятелле с чёрным трюфелем, пармезаном и трюфельным маслом',
      price: 1290,
      image: '/images/pasta-1.jpg'
    },
    {
      id: 'pasta-2',
      name: 'Carbonara Classica',
      description: 'Классическая карбонара с гуанчиале, яичным желтком и пекорино',
      price: 890,
      image: '/images/carbonara.jpg'
    },
    {
      id: 'pasta-3',
      name: 'Pappardelle al Ragù',
      description: 'Паппарделле с традиционным болонским рагу из говядины',
      price: 990,
      image: '/images/pasta-3.jpg'
    },
    {
      id: 'pasta-4',
      name: 'Cacio e Pepe',
      description: 'Римская классика — пекорино романо и чёрный перец',
      price: 790,
      image: '/images/pasta-4.jpg'
    },
    {
      id: 'pasta-5',
      name: 'Penne Arrabbiata',
      description: 'Пенне в остром томатном соусе с чесноком и перцем чили',
      price: 690,
      image: '/images/pasta-5.jpg'
    },
    {
      id: 'pasta-6',
      name: 'Lobster Ravioli',
      description: 'Равиоли с лобстером в сливочно-томатном соусе',
      price: 1590,
      image: '/images/pasta-6.jpg'
    }
  ],
  pizza: [
    {
      id: 'pizza-1',
      name: 'Burrata e Pomodoro',
      description: 'Томатный соус, свежая буррата, базилик, оливковое масло',
      price: 1190,
      image: '/images/pizza-1.jpg'
    },
    {
      id: 'pizza-2',
      name: 'Prosciutto e Funghi',
      description: 'Прошутто крудо, шампиньоны, моцарелла, томатный соус',
      price: 1090,
      image: '/images/pizza-2.jpg'
    },
    {
      id: 'pizza-3',
      name: 'Quattro Formaggi',
      description: 'Моцарелла, горгонзола, пармезан, фонтина',
      price: 990,
      image: '/images/pizza-3.jpg'
    },
    {
      id: 'pizza-4',
      name: 'Diavola',
      description: 'Острая салями, моцарелла, томатный соус, перец чили',
      price: 990,
      image: '/images/pizza-4.jpg'
    },
    {
      id: 'pizza-5',
      name: 'Margherita DOC',
      description: 'Томаты San Marzano, моцарелла ди буфала, базилик',
      price: 790,
      image: '/images/pizza-5.jpg'
    },
    {
      id: 'pizza-6',
      name: 'Tartufo e Prosciutto',
      description: 'Трюфельный крем, прошутто, моцарелла, руккола',
      price: 1390,
      image: '/images/pizza-6.jpg'
    }
  ],
  risotto: [
    {
      id: 'risotto-1',
      name: 'Risotto al Tartufo',
      description: 'Ризотто с чёрным трюфелем и пармезаном',
      price: 1490,
      image: '/images/risotto-1.jpg'
    },
    {
      id: 'risotto-2',
      name: 'Risotto ai Frutti di Mare',
      description: 'Ризотто с морепродуктами в белом вине',
      price: 1390,
      image: '/images/risotto-2.jpg'
    },
    {
      id: 'risotto-3',
      name: 'Risotto al Barolo',
      description: 'Ризотто с вином Бароло и горгонзолой',
      price: 1290,
      image: '/images/risotto-3.jpg'
    },
    {
      id: 'risotto-4',
      name: 'Risotto ai Porcini',
      description: 'Ризотто с белыми грибами и трюфельным маслом',
      price: 1190,
      image: '/images/risotto-4.jpg'
    }
  ],
  appetizers: [
    {
      id: 'appetizer-1',
      name: 'Burrata con Prosciutto',
      description: 'Свежая буррата с прошутто и рукколой',
      price: 890,
      image: '/images/appetizer-1.jpg'
    },
    {
      id: 'appetizer-2',
      name: 'Carpaccio di Manzo',
      description: 'Карпаччо из говядины с пармезаном и трюфельным маслом',
      price: 990,
      image: '/images/appetizer-2.jpg'
    },
    {
      id: 'appetizer-3',
      name: 'Bruschetta Trio',
      description: 'Ассорти брускетт: с томатами, с бурратой, с лососем',
      price: 590,
      image: '/images/appetizer-3.jpg'
    },
    {
      id: 'appetizer-4',
      name: 'Antipasto Misto',
      description: 'Ассорти итальянских закусок: прошутто, салями, сыры, оливки',
      price: 1290,
      image: '/images/appetizer-4.jpg'
    },
    {
      id: 'appetizer-5',
      name: 'Arancini al Tartufo',
      description: 'Жареные рисовые шарики с трюфелем и моцареллой',
      price: 490,
      image: '/images/appetizer-5.jpg'
    }
  ],
  desserts: [
    {
      id: 'dessert-1',
      name: 'Tiramisu Classico',
      description: 'Классический тирамису с маскарпоне и эспрессо',
      price: 590,
      image: '/images/dessert-1.jpg'
    },
    {
      id: 'dessert-2',
      name: 'Panna Cotta',
      description: 'Панна котта с ягодным кули и свежими ягодами',
      price: 490,
      image: '/images/dessert-2.jpg'
    },
    {
      id: 'dessert-3',
      name: 'Cannoli Siciliani',
      description: 'Сицилийские канноли с рикоттой и фисташками',
      price: 550,
      image: '/images/dessert-3.jpg'
    },
    {
      id: 'dessert-4',
      name: 'Affogato al Caffè',
      description: 'Мороженое, залитое горячим эспрессо',
      price: 390,
      image: '/images/dessert-4.jpg'
    },
    {
      id: 'dessert-5',
      name: 'Torta Caprese',
      description: 'Шоколадно-миндальный торт с ванильным мороженым',
      price: 650,
      image: '/images/dessert-5.jpg'
    }
  ]
};

const orders = new Map();

// ========================================
// API Routes
// ========================================

// Get menu
app.get('/api/menu', (req, res) => {
  res.json(menuData);
});

// Get menu item by id
app.get('/api/menu/:category/:id', (req, res) => {
  const { category, id } = req.params;
  const items = menuData[category];
  if (!items) {
    return res.status(404).json({ error: 'Категория не найдена' });
  }
  const item = items.find(i => i.id === id);
  if (!item) {
    return res.status(404).json({ error: 'Блюдо не найдено' });
  }
  res.json(item);
});

// Create order
app.post('/api/order', (req, res) => {
  const { items, total, customer, deliveryAddress, deliveryTime, paymentMethod } = req.body;

  if (!items || items.length === 0) {
    return res.status(400).json({ success: false, error: 'Корзина пуста' });
  }

  if (!customer || !customer.name || !customer.phone) {
    return res.status(400).json({ success: false, error: 'Заполните контактные данные' });
  }

  if (!deliveryAddress) {
    return res.status(400).json({ success: false, error: 'Укажите адрес доставки' });
  }

  const orderId = uuidv4().slice(0, 8).toUpperCase();
  const orderNumber = Math.floor(1000 + Math.random() * 9000);
  
  const order = {
    id: orderId,
    orderNumber: `#${orderNumber}`,
    items,
    total,
    customer,
    deliveryAddress,
    deliveryTime,
    paymentMethod,
    status: 'new',
    createdAt: new Date().toISOString()
  };

  orders.set(orderId, order);

  console.log('📦 Новый заказ:', order);

  // Имитация отправки уведомления
  setTimeout(() => {
    console.log(`🔔 Уведомление отправлено клиенту ${customer.name} на номер ${customer.phone}`);
  }, 1000);

  res.json({
    success: true,
    orderId: order.orderNumber,
    order: order
  });
});

// Get order by ID
app.get('/api/order/:id', (req, res) => {
  const { id } = req.params;
  const order = orders.get(id);
  if (!order) {
    return res.status(404).json({ error: 'Заказ не найден' });
  }
  res.json(order);
});

// Get all orders (admin)
app.get('/api/orders', (req, res) => {
  const allOrders = Array.from(orders.values()).sort((a, b) => 
    new Date(b.createdAt) - new Date(a.createdAt)
  );
  res.json(allOrders);
});

// Update order status
app.patch('/api/order/:id/status', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  
  const order = orders.get(id);
  if (!order) {
    return res.status(404).json({ error: 'Заказ не найден' });
  }

  const validStatuses = ['new', 'confirming', 'cooking', 'delivering', 'delivered', 'cancelled'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: 'Неверный статус' });
  }

  order.status = status;
  order.updatedAt = new Date().toISOString();

  console.log(`📋 Статус заказа ${order.orderNumber} изменён на: ${status}`);

  res.json({ success: true, order });
});

// ========================================
// Serve frontend for all other routes
// ========================================
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ========================================
// Start Server
// ========================================
app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════╗
║     🍝 LUXORIA ITALIA SERVER                  ║
╠═══════════════════════════════════════════════╣
║  Server running at:                           ║
║  ➜  http://localhost:${PORT}                     ║
║                                               ║
║  API Endpoints:                               ║
║  ➜  GET  /api/menu                           ║
║  ➜  POST /api/order                          ║
║  ➜  GET  /api/orders                         ║
║                                               ║
║  Press Ctrl+C to stop                         ║
╚═══════════════════════════════════════════════╝
  `);
});
