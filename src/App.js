import React, { useState, useEffect } from 'react';
import { ShoppingBag, Plus, Edit2, Trash2, Save, X, LogOut, Package } from 'lucide-react';

const AdminPanel = () => {
  const [products, setProducts] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [editingProduct, setEditingProduct] = useState(null);
  const [isAdding, setIsAdding] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    image: ''
  });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [channel] = useState(() => new BroadcastChannel('medica-sync'));

  useEffect(() => {
    loadProducts();

    // Слушаем изменения из других вкладок
    const handleStorage = (e) => {
      if (e.key === 'medica-products') {
        loadProducts();
      }
    };

    window.addEventListener('storage', handleStorage);

    // Слушаем сообщения от других приложений на том же домене
    channel.onmessage = (event) => {
      if (event.data.type === 'PRODUCTS_UPDATED') {
        loadProducts();
      }
    };

    return () => {
      window.removeEventListener('storage', handleStorage);
      channel.close();
    };
  }, [channel]);

  const loadProducts = () => {
    try {
      setLoading(true);
      const stored = localStorage.getItem('medica-products');
      
      if (stored) {
        setProducts(JSON.parse(stored));
      } else {
        const initialProducts = [
          { id: 1, name: 'Мукалтин', price: 250, image: '/papka/mukaltin.jpg' },
          { id: 2, name: 'Парацетамол', price: 300, image: '/papka/parazetomol.png' },
          { id: 3, name: 'Терафлю', price: 1200, image: '/papka/teraflu.jpg' },
          { id: 4, name: 'Хило-Комод', price: 3500, image: '/papka/hilocomod.png' },
          { id: 5, name: 'Хилак Форте', price: 2700, image: '/papka/hilakForte.png' },
          { id: 6, name: 'Кызыл май', price: 1500, image: '/papka/kyzylMay.png' },
          { id: 7, name: 'Омепразол', price: 2400, image: '/papka/omeprazol.jpg' },
          { id: 8, name: 'Нормобакт', price: 4500, image: '/papka/normobakt.png' },
          { id: 9, name: 'Адивит', price: 3200, image: '/papka/adivit.png' },
          { id: 10, name: 'Ново-пассит', price: 4100, image: '/papka/novopassit.png' },
          { id: 11, name: 'Нафазолин', price: 900, image: '/papka/nafazolin.png' },
          { id: 12, name: 'Лазолван', price: 2800, image: '/papka/lazolvan.png' },
          { id: 13, name: 'Трахисан', price: 2800, image: '/papka/trahisan.png' }
        ];
        saveProducts(initialProducts);
        setProducts(initialProducts);
      }
    } catch (error) {
      console.error('Ошибка загрузки:', error);
      showMessage('Ошибка загрузки продуктов', 'error');
    } finally {
      setLoading(false);
    }
  };

  const saveProducts = (updatedProducts) => {
    try {
      localStorage.setItem('medica-products', JSON.stringify(updatedProducts));
      
      // Оповещаем другие приложения об изменениях
      channel.postMessage({ 
        type: 'PRODUCTS_UPDATED', 
        timestamp: Date.now() 
      });
      
      return true;
    } catch (error) {
      console.error('Ошибка сохранения:', error);
      showMessage('Ошибка сохранения данных', 'error');
      return false;
    }
  };

  const showMessage = (text, type) => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 3000);
  };

  const handleLogin = () => {
    if (loginData.username === 'admin' && loginData.password === 'admin123') {
      setIsAuthenticated(true);
      showMessage('Успешный вход!', 'success');
    } else {
      showMessage('Неверный логин или пароль', 'error');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setLoginData({ username: '', password: '' });
  };

  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.price) {
      showMessage('Заполните все обязательные поля', 'error');
      return;
    }

    const product = {
      id: Date.now(),
      name: newProduct.name,
      price: parseFloat(newProduct.price),
      image: newProduct.image || 'papka/default.png'
    };

    const updatedProducts = [...products, product];
    const saved = saveProducts(updatedProducts);
    
    if (saved) {
      setProducts(updatedProducts);
      setNewProduct({ name: '', price: '', image: '' });
      setIsAdding(false);
      showMessage('Продукт добавлен!', 'success');
    }
  };

  const handleUpdateProduct = (id) => {
    if (!editingProduct.name || !editingProduct.price) {
      showMessage('Заполните все обязательные поля', 'error');
      return;
    }

    const updatedProducts = products.map(p =>
      p.id === id ? { ...editingProduct, price: parseFloat(editingProduct.price) } : p
    );
    
    const saved = saveProducts(updatedProducts);
    
    if (saved) {
      setProducts(updatedProducts);
      setEditingProduct(null);
      showMessage('Продукт обновлен!', 'success');
    }
  };

  const handleDeleteProduct = (id) => {
    if (!window.confirm('Вы уверены, что хотите удалить этот продукт?')) return;

    const updatedProducts = products.filter(p => p.id !== id);
    const saved = saveProducts(updatedProducts);
    
    if (saved) {
      setProducts(updatedProducts);
      showMessage('Продукт удален!', 'success');
    }
  };

  if (!isAuthenticated) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(180deg, #072016 0%, #051a12 60%, #04140e 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}>
        <div style={{
          background: 'rgba(11,42,30,0.9)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '16px',
          padding: '40px',
          maxWidth: '420px',
          width: '100%',
          boxShadow: '0 0 40px rgba(24,195,126,0.15)'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <ShoppingBag size={48} color="#18c37e" style={{ marginBottom: '16px' }} />
            <h1 style={{ color: '#8bd5b1', fontSize: '28px', margin: '0 0 8px 0' }}>
              Админ Панель
            </h1>
            <p style={{ color: '#a6cdb8', margin: 0 }}>Medica</p>
          </div>

          <div>
            <input
              type="text"
              placeholder="Логин (admin)"
              value={loginData.username}
              onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
              onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
              style={{
                width: '100%',
                padding: '12px 16px',
                marginBottom: '16px',
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '8px',
                color: '#eaf7f0',
                fontSize: '15px',
                outline: 'none'
              }}
            />
            <input
              type="password"
              placeholder="Пароль (admin123)"
              value={loginData.password}
              onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
              onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
              style={{
                width: '100%',
                padding: '12px 16px',
                marginBottom: '24px',
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '8px',
                color: '#eaf7f0',
                fontSize: '15px',
                outline: 'none'
              }}
            />
            <button
              onClick={handleLogin}
              style={{
                width: '100%',
                padding: '12px',
                background: '#18c37e',
                border: 'none',
                borderRadius: '8px',
                color: '#04140e',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                boxShadow: '0 0 20px rgba(24,195,126,0.3)'
              }}
            >
              Войти
            </button>
          </div>

          {message.text && (
            <div style={{
              marginTop: '20px',
              padding: '12px',
              background: message.type === 'success' ? 'rgba(76,175,80,0.2)' : 'rgba(244,67,54,0.2)',
              border: `1px solid ${message.type === 'success' ? '#4caf50' : '#f44336'}`,
              borderRadius: '8px',
              color: message.type === 'success' ? '#4caf50' : '#f44336',
              textAlign: 'center'
            }}>
              {message.text}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(180deg, #072016 0%, #051a12 60%, #04140e 100%)',
      padding: '20px'
    }}>
      <header style={{
        background: 'rgba(10,62,22,0.85)',
        padding: '16px 24px',
        borderRadius: '12px',
        marginBottom: '24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 0 30px rgba(24,195,126,0.1)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Package size={32} color="#18c37e" />
          <div>
            <h1 style={{ color: '#8bd5b1', margin: 0, fontSize: '24px' }}>
              Админ Панель
            </h1>
            <p style={{ color: '#a6cdb8', margin: 0, fontSize: '14px' }}>
              Управление каталогом продуктов
            </p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 20px',
            background: '#f44336',
            border: 'none',
            borderRadius: '8px',
            color: 'white',
            cursor: 'pointer',
            fontSize: '15px',
            fontWeight: '600'
          }}
        >
          <LogOut size={18} />
          Выйти
        </button>
      </header>

      {message.text && (
        <div style={{
          padding: '16px',
          background: message.type === 'success' ? 'rgba(76,175,80,0.2)' : 'rgba(244,67,54,0.2)',
          border: `1px solid ${message.type === 'success' ? '#4caf50' : '#f44336'}`,
          borderRadius: '8px',
          color: message.type === 'success' ? '#4caf50' : '#f44336',
          marginBottom: '24px',
          textAlign: 'center',
          fontWeight: '600'
        }}>
          {message.text}
        </div>
      )}

      <div style={{ marginBottom: '24px' }}>
        <button
          onClick={() => setIsAdding(!isAdding)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 24px',
            background: '#18c37e',
            border: 'none',
            borderRadius: '8px',
            color: '#04140e',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: '600',
            boxShadow: '0 0 20px rgba(24,195,126,0.3)'
          }}
        >
          {isAdding ? <X size={20} /> : <Plus size={20} />}
          {isAdding ? 'Отмена' : 'Добавить продукт'}
        </button>
      </div>

      {isAdding && (
        <div style={{
          background: 'rgba(10,62,22,0.85)',
          padding: '24px',
          borderRadius: '12px',
          marginBottom: '24px',
          border: '1px solid rgba(139,213,177,0.15)'
        }}>
          <h3 style={{ color: '#8bd5b1', marginBottom: '16px' }}>Новый продукт</h3>
          <div style={{ display: 'grid', gap: '16px' }}>
            <input
              type="text"
              placeholder="Название продукта *"
              value={newProduct.name}
              onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
              style={{
                padding: '12px',
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '8px',
                color: '#eaf7f0',
                fontSize: '15px'
              }}
            />
            <input
              type="number"
              placeholder="Цена (₸) *"
              value={newProduct.price}
              onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
              style={{
                padding: '12px',
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '8px',
                color: '#eaf7f0',
                fontSize: '15px'
              }}
            />
            <input
              type="text"
              placeholder="Путь к изображению (опционально)"
              value={newProduct.image}
              onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
              style={{
                padding: '12px',
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '8px',
                color: '#eaf7f0',
                fontSize: '15px'
              }}
            />
            <button
              onClick={handleAddProduct}
              style={{
                padding: '12px',
                background: '#18c37e',
                border: 'none',
                borderRadius: '8px',
                color: '#04140e',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Добавить
            </button>
          </div>
        </div>
      )}

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '20px'
      }}>
        {loading ? (
          <div style={{ color: '#a6cdb8', textAlign: 'center', gridColumn: '1/-1' }}>
            Загрузка...
          </div>
        ) : products.length === 0 ? (
          <div style={{ color: '#a6cdb8', textAlign: 'center', gridColumn: '1/-1' }}>
            Продукты не найдены
          </div>
        ) : (
          products.map(product => (
            <div
              key={product.id}
              style={{
                background: 'rgba(11,42,30,0.75)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '12px',
                padding: '20px',
                boxShadow: '0 0 20px rgba(24,195,126,0.05)'
              }}
            >
              {editingProduct?.id === product.id ? (
                <div style={{ display: 'grid', gap: '12px' }}>
                  <input
                    type="text"
                    value={editingProduct.name}
                    onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                    style={{
                      padding: '10px',
                      background: 'rgba(255,255,255,0.08)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '6px',
                      color: '#eaf7f0',
                      fontSize: '14px'
                    }}
                  />
                  <input
                    type="number"
                    value={editingProduct.price}
                    onChange={(e) => setEditingProduct({ ...editingProduct, price: e.target.value })}
                    style={{
                      padding: '10px',
                      background: 'rgba(255,255,255,0.08)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '6px',
                      color: '#eaf7f0',
                      fontSize: '14px'
                    }}
                  />
                  <input
                    type="text"
                    value={editingProduct.image}
                    onChange={(e) => setEditingProduct({ ...editingProduct, image: e.target.value })}
                    style={{
                      padding: '10px',
                      background: 'rgba(255,255,255,0.08)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '6px',
                      color: '#eaf7f0',
                      fontSize: '14px'
                    }}
                  />
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      onClick={() => handleUpdateProduct(product.id)}
                      style={{
                        flex: 1,
                        padding: '10px',
                        background: '#4caf50',
                        border: 'none',
                        borderRadius: '6px',
                        color: 'white',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px'
                      }}
                    >
                      <Save size={16} />
                      Сохранить
                    </button>
                    <button
                      onClick={() => setEditingProduct(null)}
                      style={{
                        flex: 1,
                        padding: '10px',
                        background: '#666',
                        border: 'none',
                        borderRadius: '6px',
                        color: 'white',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px'
                      }}
                    >
                      <X size={16} />
                      Отмена
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div style={{
                    width: '100%',
                    height: '180px',
                    background: 'rgba(24,195,126,0.1)',
                    borderRadius: '8px',
                    marginBottom: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#a6cdb8',
                    fontSize: '14px'
                  }}>
                    {product.image ? product.image.split('/').pop() : 'Без изображения'}
                  </div>
                  <h3 style={{
                    color: '#eaf7f0',
                    marginBottom: '8px',
                    fontSize: '18px'
                  }}>
                    {product.name}
                  </h3>
                  <p style={{
                    color: '#8bd5b1',
                    fontSize: '20px',
                    fontWeight: '600',
                    marginBottom: '16px'
                  }}>
                    {product.price} ₸
                  </p>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      onClick={() => setEditingProduct(product)}
                      style={{
                        flex: 1,
                        padding: '10px',
                        background: '#2196F3',
                        border: 'none',
                        borderRadius: '6px',
                        color: 'white',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px'
                      }}
                    >
                      <Edit2 size={16} />
                      Изменить
                    </button>
                    <button
                      onClick={() => handleDeleteProduct(product.id)}
                      style={{
                        flex: 1,
                        padding: '10px',
                        background: '#f44336',
                        border: 'none',
                        borderRadius: '6px',
                        color: 'white',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px'
                      }}
                    >
                      <Trash2 size={16} />
                      Удалить
                    </button>
                  </div>
                </>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminPanel;