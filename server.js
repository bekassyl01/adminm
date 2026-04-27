// server.js - Простой REST API сервер для продуктов
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3001;
const DATA_FILE = path.join(__dirname, 'products.json');

// Middleware
app.use(cors());
app.use(express.json());

// Инициализация файла данных
if (!fs.existsSync(DATA_FILE)) {
  const initialData = {
    products: [
      { id: 1, name: 'Мукалтин', price: 250, image: 'papka/mukaltin.jpg' },
      { id: 2, name: 'Парацетамол', price: 300, image: 'papka/parazetomol.png' },
      { id: 3, name: 'Терафлю', price: 1200, image: 'papka/teraflu.jpg' },
      { id: 4, name: 'Хило-Комод', price: 3500, image: 'papka/hilocomod.png' },
      { id: 5, name: 'Хилак Форте', price: 2700, image: 'papka/hilakForte.png' },
      { id: 6, name: 'Кызыл май', price: 1500, image: 'papka/kyzylMay.png' },
      { id: 7, name: 'Омепразол', price: 2400, image: 'papka/omeprazol.jpg' },
      { id: 8, name: 'Нормобакт', price: 4500, image: 'papka/normobakt.png' },
      { id: 9, name: 'Адивит', price: 3200, image: 'papka/adivit.png' },
      { id: 10, name: 'Ново-пассит', price: 4100, image: 'papka/novopassit.png' },
      { id: 11, name: 'Нафазолин', price: 900, image: 'papka/nafazolin.png' },
      { id: 12, name: 'Лазолван', price: 2800, image: 'papka/lazolvan.png' },
      { id: 13, name: 'Трахисан', price: 2800, image: 'papka/trahisan.png' }
    ]
  };
  fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2));
}

// Вспомогательные функции
const readData = () => {
  const data = fs.readFileSync(DATA_FILE, 'utf8');
  return JSON.parse(data);
};

const writeData = (data) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};

// Получить все продукты
app.get('/products', (req, res) => {
  try {
    const data = readData();
    res.json(data.products);
  } catch (error) {
    res.status(500).json({ error: 'Ошибка чтения данных' });
  }
});

// Получить один продукт
app.get('/products/:id', (req, res) => {
  try {
    const data = readData();
    const product = data.products.find(p => p.id === parseInt(req.params.id));
    
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ error: 'Продукт не найден' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Ошибка чтения данных' });
  }
});

// Создать новый продукт
app.post('/products', (req, res) => {
  try {
    const data = readData();
    const newProduct = {
      id: req.body.id || Date.now(),
      name: req.body.name,
      price: req.body.price,
      image: req.body.image || 'papka/default.png'
    };
    
    data.products.push(newProduct);
    writeData(data);
    
    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ error: 'Ошибка создания продукта' });
  }
});

// Обновить продукт
app.put('/products/:id', (req, res) => {
  try {
    const data = readData();
    const index = data.products.findIndex(p => p.id === parseInt(req.params.id));
    
    if (index !== -1) {
      data.products[index] = {
        ...data.products[index],
        ...req.body,
        id: parseInt(req.params.id)
      };
      writeData(data);
      res.json(data.products[index]);
    } else {
      res.status(404).json({ error: 'Продукт не найден' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Ошибка обновления продукта' });
  }
});

// Удалить продукт
app.delete('/products/:id', (req, res) => {
  try {
    const data = readData();
    const index = data.products.findIndex(p => p.id === parseInt(req.params.id));
    
    if (index !== -1) {
      const deleted = data.products.splice(index, 1);
      writeData(data);
      res.json(deleted[0]);
    } else {
      res.status(404).json({ error: 'Продукт не найден' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Ошибка удаления продукта' });
  }
});

app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
  console.log(`API доступен по адресу http://localhost:${PORT}/products`);
});