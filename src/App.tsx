import { useState, useEffect } from 'react';

function App() {
  // State for Navigation
  const [activeTab, setActiveTab] = useState<
    'home' | 'orders' | 'partner' | 'profile'
  >('home');

  // State for Order Box Inputsa
  const [orderQuery, setOrderQuery] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [preferredShop, setPreferredShop] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [adminPin, setAdminPin] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);
  const [tapCount, setTapCount] = useState(0);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [showCustomerLogin, setShowCustomerLogin] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [loginMobile, setLoginMobile] = useState('');
  const [isCustomerLoggedIn, setIsCustomerLoggedIn] = useState(false);
  const [customerData, setCustomerData] = useState<any>(null);
  const [showEditProfile, setShowEditProfile] = useState(false);

  // State for Success Message
  const [orderSent, setOrderSent] = useState<boolean>(false);

  // 🆕 ORDER HISTORY STATE
  const [orders, setOrders] = useState<any[]>([]);

  // Load orders from localStorage on app start
  useEffect(() => {
    const saved = localStorage.getItem('ghartak_orders');
    if (saved) {
      setOrders(JSON.parse(saved));
    }
  }, []);
  // Load customer from localStorage on app start
  useEffect(() => {
    const savedCustomer = localStorage.getItem('ghartak_customer');

    if (savedCustomer) {
      const customer = JSON.parse(savedCustomer);

      setCustomerData(customer);
      setIsCustomerLoggedIn(true);
      setCustomerPhone(customer.mobile);
      setCustomerName(customer.name);
      setLoginMobile(customer.mobile);
      setDeliveryAddress(customer.address || '');
    }
  }, []);

  // Save orders to localStorage
  const saveOrder = (newOrder: any) => {
    const updated = [newOrder, ...orders];
    setOrders(updated);
    localStorage.setItem('ghartak_orders', JSON.stringify(updated));
  };
  const updateOrderStatus = (
    id: number,
    status: 'Accepted' | 'Rejected' | 'Delivered'
  ) => {
    const updatedOrders = orders.map((order) =>
      order.id === id ? { ...order, status } : order
    );

    setOrders(updatedOrders);
    localStorage.setItem('ghartak_orders', JSON.stringify(updatedOrders));
  };
  const handleAdminLogin = () => {
    if (adminPin === '1234') {
      setIsAdmin(true);
      setShowAdminLogin(false);
      setAdminPin('');
      setActiveTab('orders');

      alert('Admin Login Successful');
    } else {
      alert('Wrong PIN');
    }
  };

  const handleAdminLogout = () => {
    setIsAdmin(false);
    setAdminPin('');
    setActiveTab('home');
    alert('Admin Logged Out');
  };
  const handleCustomerLogin = () => {
    console.log('Login function called');
    if (!customerName.trim()) {
      alert('Please enter your name.');
      return;
    }

    if (!loginMobile.trim()) {
      alert('Please enter your mobile number.');
      return;
    }

    const customer = {
      name: customerName,
      mobile: loginMobile,
      address: deliveryAddress,
    };

    localStorage.setItem('ghartak_customer', JSON.stringify(customer));

    setCustomerData(customer);
    setIsCustomerLoggedIn(true);
    setCustomerPhone(loginMobile);
    setDeliveryAddress(customer.address || '');

    setShowCustomerLogin(false);

    alert('Login Successful');
  };

  // Generates a clean, formatted WhatsApp link based on user inputs
  const getWhatsAppLink = () => {
    const phoneNumber = '918085020329';
    let message = 'Hello GHARTAK! 🛵\n\nI want to place an order:';

    if (orderQuery.trim()) {
      message += `\n\n📦 *Order Items:*\n${orderQuery}`;
    } else {
      message += '\n- Custom Order (Details via chat)';
    }
    if (customerPhone.trim()) {
      message += `\n\n📱 *Customer Mobile:*\n${customerPhone}`;
    }

    if (preferredShop.trim()) {
      message += `\n\n🏪 *Preferred Shop/Store:*\n${preferredShop}`;
    }

    if (deliveryAddress.trim()) {
      message += `\n\n📍 *Delivery Address:*\n${deliveryAddress}`;
    }

    message += '\n\n*--- I agree to GHARTAK Order Policy ---*';

    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  };

  // 🚀 ORDER HANDLER (UPDATED WITH HISTORY)
  const handleOrderClick = () => {
    if (!orderQuery.trim()) {
      alert(
        'Please enter what you want to order / Order items डालना जरूरी है।'
      );
      return;
    }

    if (!deliveryAddress.trim()) {
      alert('Please enter delivery address.');
      return;
    }

    if (!customerPhone.trim()) {
      alert('Please enter your mobile number.');
      return;
    }
    // Create new order object
    const newOrder = {
      id: Date.now(),
      items: orderQuery,
      shop: preferredShop,
      address: deliveryAddress,
      phone: customerPhone,
      status: 'Pending',
      time: new Date().toLocaleString(),
    };
    // Save latest address for logged-in customer
    if (isCustomerLoggedIn && customerData) {
      const updatedCustomer = {
        ...customerData,
        address: deliveryAddress,
      };

      localStorage.setItem('ghartak_customer', JSON.stringify(updatedCustomer));

      setCustomerData(updatedCustomer);
    }
    const whatsappLink = getWhatsAppLink();
    // Save it to history
    saveOrder(newOrder);
    setOrderSent(true);

    setOrderQuery('');
    setPreferredShop('');

    // Delivery Address ko abhi clear nahi karenge
    // setDeliveryAddress('');

    // Opens WhatsApp after a short delay for smooth feel
    setTimeout(() => {
      window.open(whatsappLink, '_blank');
    }, 600);
    // Hides success message after 3 seconds
    setTimeout(() => {
      setOrderSent(false);
    }, 3000);
  };

  return (
    <div
      style={{
        background: 'black',
        minHeight: '100vh',
        color: 'white',
        fontFamily: 'Arial, sans-serif',
        paddingBottom: '100px',
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid #111',
        }}
      >
        <div>
          <h1
            onClick={() => {
              const newCount = tapCount + 1;
              setTapCount(newCount);

              if (newCount >= 5) {
                setShowAdminLogin(true);
                setTapCount(0);
              }
            }}
            style={{
              color: '#ff6b00',
              margin: 0,
              fontSize: '32px',
              fontWeight: '900',
              letterSpacing: '2px',
              textShadow: '0 0 15px rgba(255,107,0,0.4)',
              cursor: 'pointer',
            }}
          >
            GHARTAK
          </h1>
          <div
            style={{
              display: 'flex',
              gap: '10px',
              marginTop: '4px',
              flexWrap: 'wrap',
            }}
          >
            <span style={{ color: '#aaa', fontSize: '14px' }}>📍 Bacheli</span>
            <span
              style={{ color: '#25D366', fontSize: '14px', fontWeight: 'bold' }}
            >
              ⚡ Superfast Doorstep Delivery
            </span>
          </div>
        </div>

        <button
          onClick={() => {
            if (!isCustomerLoggedIn) {
              setShowCustomerLogin(true);
            }
          }}
          style={{
            background: 'linear-gradient(135deg,#ff6b00,#ff8c42)',
            color: 'white',
            border: 'none',
            padding: '12px 22px',
            borderRadius: '12px',
            boxShadow: '0 0 15px rgba(255,107,0,0.25)',
            fontWeight: 'bold',
            cursor: 'pointer',
          }}
        >
          {isCustomerLoggedIn ? customerData?.name : 'Login'}
        </button>
      </div>

      {/* HOME TAB */}
      {activeTab === 'home' && (
        <>
          {/* Hero Section */}
          <div style={{ padding: '20px' }}>
            <h2
              style={{
                fontSize: '44px',
                color: '#ffffff',
                margin: '10px 0',
                textShadow: '0 0 25px rgba(255,107,0,0.5)',
                lineHeight: '1.1',
              }}
            >
              Anything.
              <br />
              Anytime.
              <br />
              Delivered.
            </h2>
            <p style={{ color: '#ccc', fontSize: '16px' }}>
              Food • Grocery • Medicine • Parcel • Vegetables
            </p>
            <p
              style={{
                color: '#888',
                marginTop: '12px',
                fontSize: '14px',
                letterSpacing: '0.5px',
              }}
            >
              Trusted by people in Bacheli ❤️
            </p>
            <div
              style={{
                marginTop: '20px',
                background: 'rgba(255,107,0,0.08)',
                border: '1px solid rgba(255,107,0,0.2)',
                borderRadius: '16px',
                padding: '15px',
              }}
            >
              <div style={{ color: '#ff6b00', fontWeight: 'bold' }}>
                ⚡ Fast Delivery
              </div>

              <div
                style={{
                  color: '#ccc',
                  marginTop: '5px',
                  fontSize: '14px',
                }}
              >
                Food, Grocery, Medicine, Parcel and daily essentials delivered
                to your doorstep.
              </div>
            </div>
            <div
              onClick={handleOrderClick}
              style={{ display: 'inline-block', cursor: 'pointer' }}
            >
              <button
                style={{
                  marginTop: '15px',
                  background: '#25D366',
                  boxShadow: '0 0 15px rgba(37,211,102,0.5)',
                  color: 'white',
                  border: 'none',
                  padding: '16px 30px',
                  borderRadius: '10px',
                  fontSize: '18px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                }}
              >
                🛵 Order on WhatsApp
              </button>
            </div>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '10px',
              padding: '0 20px 20px 20px',
            }}
          >
            <div
              style={{
                background: '#111',
                padding: '15px',
                borderRadius: '15px',
                textAlign: 'center',
                border: '1px solid #222',
              }}
            >
              <div
                style={{
                  color: '#ff6b00',
                  fontSize: '22px',
                  fontWeight: 'bold',
                }}
              >
                500+
              </div>
              <div style={{ color: '#aaa', fontSize: '12px' }}>Deliveries</div>
            </div>

            <div
              style={{
                background: '#111',
                padding: '15px',
                borderRadius: '15px',
                textAlign: 'center',
                border: '1px solid #222',
              }}
            >
              <div
                style={{
                  color: '#25D366',
                  fontSize: '22px',
                  fontWeight: 'bold',
                }}
              >
                15 min
              </div>
              <div style={{ color: '#aaa', fontSize: '12px' }}>Avg Time</div>
            </div>

            <div
              style={{
                background: '#111',
                padding: '15px',
                borderRadius: '15px',
                textAlign: 'center',
                border: '1px solid #222',
              }}
            >
              <div
                style={{
                  color: '#ffd700',
                  fontSize: '22px',
                  fontWeight: 'bold',
                }}
              >
                4.9★
              </div>
              <div style={{ color: '#aaa', fontSize: '12px' }}>Rating</div>
            </div>
          </div>
          {/* Success Message */}
          {orderSent && (
            <div style={{ padding: '0 20px' }}>
              <div
                style={{
                  padding: '15px',
                  background: 'rgba(37,211,102,0.1)',
                  border: '1px solid #25D366',
                  borderRadius: '12px',
                  color: '#25D366',
                  fontWeight: 'bold',
                  textAlign: 'center',
                }}
              >
                ✅ Preparing your order... Opening WhatsApp
              </div>
            </div>
          )}

          {/* Smart Order Box */}
          <div style={{ padding: '20px' }}>
            <div
              style={{
                background: 'linear-gradient(135deg, #0a0a0a, #141414)',
                padding: '24px',
                borderRadius: '24px',
                border: '1px solid rgba(255,107,0,0.25)',
                boxShadow: '0 0 25px rgba(255,107,0,0.08)',
              }}
            >
              <h3
                style={{
                  margin: '0 0 8px 0',
                  color: '#ff6b00',
                  fontSize: '24px',
                  fontWeight: 'bold',
                }}
              >
                Direct Order Engine ⚡
              </h3>

              <p
                style={{
                  color: '#888',
                  marginTop: 0,
                  marginBottom: '20px',
                  fontSize: '14px',
                }}
              >
                Order anything from your favorite shops in seconds.
              </p>

              <input
                type="text"
                value={orderQuery}
                onChange={(e) => setOrderQuery(e.target.value)}
                placeholder="🔍 Order food, grocery, medicine or anything..."
                style={{
                  width: '100%',
                  padding: '16px',
                  borderRadius: '12px',
                  border: '1px solid #444',
                  background: '#1a1a1a',
                  color: 'white',
                  fontSize: '16px',
                  outline: 'none',
                  boxSizing: 'border-box',
                }}
              />

              <input
                type="text"
                value={preferredShop}
                onChange={(e) => setPreferredShop(e.target.value)}
                placeholder="🏪 Preferred Shop Name? (Optional, or tell us on call)"
                style={{
                  width: '100%',
                  marginTop: '15px',
                  padding: '16px',
                  borderRadius: '12px',
                  border: '1px solid #333',
                  background: '#1a1a1a',
                  color: 'white',
                  fontSize: '16px',
                  outline: 'none',
                  boxSizing: 'border-box',
                }}
              />
              <input
                type="tel"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="📱 Your Mobile Number"
                style={{
                  width: '100%',
                  marginTop: '15px',
                  padding: '16px',
                  borderRadius: '12px',
                  border: '1px solid #333',
                  background: '#1a1a1a',
                  color: 'white',
                  fontSize: '16px',
                  outline: 'none',
                  boxSizing: 'border-box',
                }}
              />
              <textarea
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                placeholder="📍 Enter delivery address..."
                style={{
                  width: '100%',
                  marginTop: '15px',
                  padding: '16px',
                  borderRadius: '12px',
                  border: '1px solid #333',
                  background: '#1a1a1a',
                  color: 'white',
                  fontSize: '16px',
                  outline: 'none',
                  minHeight: '80px',
                  boxSizing: 'border-box',
                  resize: 'vertical',
                }}
              ></textarea>

              <div
                style={{
                  marginTop: '15px',
                  padding: '12px 15px',
                  background: 'rgba(255,107,0,0.05)',
                  borderRadius: '10px',
                  border: '1px solid rgba(255,107,0,0.2)',
                  fontSize: '13px',
                  color: '#ccc',
                  lineHeight: '1.5',
                }}
              >
                <div
                  style={{
                    color: '#ff6b00',
                    fontWeight: 'bold',
                    marginBottom: '6px',
                  }}
                >
                  ⚠️ GHARTAK Ordering Terms:
                </div>
                <div style={{ marginBottom: '4px' }}>
                  • Orders{' '}
                  <strong style={{ color: '#fff' }}>cannot be cancelled</strong>{' '}
                  once items are purchased from the shop.
                </div>
                <div style={{ marginBottom: '4px' }}>
                  • Orders above <strong style={{ color: '#fff' }}>₹500</strong>{' '}
                  require advance payment{' '}
                  <strong style={{ color: '#ff6b00' }}>
                    (UPI: 8085020329)
                  </strong>
                  .
                </div>
                <div style={{ marginBottom: '4px' }}>
                  • You can specify your preferred shop above or inform us via
                  call.
                </div>
                <div>
                  • ⏰ Service Hours:{' '}
                  <strong style={{ color: '#fff' }}>9:00 AM - 10:00 PM</strong>
                </div>
              </div>

              <div onClick={handleOrderClick} style={{ cursor: 'pointer' }}>
                <button
                  style={{
                    marginTop: '15px',
                    width: '100%',
                    background: '#ff6b00',
                    boxShadow: '0 0 12px rgba(255,107,0,0.4)',
                    color: 'white',
                    border: 'none',
                    padding: '16px',
                    borderRadius: '12px',
                    fontSize: '18px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                  }}
                >
                  {orderQuery.trim()
                    ? 'Send Order to WhatsApp'
                    : 'Open WhatsApp Order'}
                </button>
              </div>
            </div>
          </div>

          {/* Quick Services */}
          <h2
            style={{
              color: 'white',
              paddingLeft: '20px',
              marginBottom: '10px',
              fontSize: '24px',
              fontWeight: 'bold',
            }}
          >
            Quick Services ⚡
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '15px',
              padding: '0 20px 20px 20px',
            }}
          >
            {[
              { label: '🍔 Food', search: 'Food Delivery' },
              { label: '🛒 Grocery', search: 'Groceries / Kirana' },
              { label: '💊 Medicine', search: 'Urgent Medicines' },
              { label: '📦 Parcel', search: 'Parcel Pickup & Drop' },
              { label: '🥦 Vegetables', search: 'Fresh Vegetables' },
              { label: '🥛 Milk', search: 'Milk & Dairy Essentials' },
            ].map((item) => (
              <div
                key={item.label}
                onClick={() => {
                  setOrderQuery(`I need ${item.search.toLowerCase()}`);
                  window.scrollTo({ top: 300, behavior: 'smooth' });
                }}
                style={{
                  background: 'linear-gradient(135deg, #111, #1a1a1a)',
                  boxShadow: '0 0 20px rgba(255,107,0,0.08)',
                  padding: '28px 20px',
                  borderRadius: '22px',
                  textAlign: 'center',
                  border: '1px solid rgba(255,107,0,0.25)',
                  fontSize: '17px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  minHeight: '95px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {item.label}
              </div>
            ))}
          </div>

          {/* Promo Section - RESTORED */}
          <div
            style={{
              margin: '20px',
              padding: '20px',
              borderRadius: '18px',
              background: 'linear-gradient(135deg, #ff6b00, #ff8c42)',
              color: 'white',
            }}
          >
            <h3 style={{ margin: 0, fontSize: '24px' }}>
              🛵 We Deliver Anything
            </h3>
            <p
              style={{
                marginTop: '10px',
                color: '#fff5ee',
                lineHeight: '1.5',
                margin: '10px 0 0 0',
              }}
            >
              Food, Grocery, Medicine, Parcel and daily essentials delivered
              fast at your doorstep.
            </p>
          </div>

          {/* Free Delivery Offer - RESTORED */}
          <div
            style={{
              margin: '20px',
              padding: '18px',
              borderRadius: '20px',
              background: 'linear-gradient(135deg, #ff6b00, #ff8c42)',
              color: 'white',
            }}
          >
            <h2 style={{ margin: 0, fontSize: '22px' }}>
              🎁 Free Delivery Offer
            </h2>
            <p
              style={{ marginTop: '10px', marginBottom: 0, lineHeight: '1.5' }}
            >
              Get free delivery on your first order above ₹199.
            </p>
          </div>

          {/* Why Choose Us - RESTORED */}
          <div style={{ padding: '20px' }}>
            <h2
              style={{ color: 'white', marginBottom: '15px', fontSize: '24px' }}
            >
              Why Choose GHARTAK? 🚀
            </h2>
            {[
              '⚡ Superfast Delivery',
              '🛵 Local Delivery Partners',
              '📦 Order Anything Anytime',
            ].map((text, idx) => (
              <div
                key={idx}
                style={{
                  background: '#1a1a1a',
                  padding: '18px',
                  borderRadius: '18px',
                  marginBottom: '12px',
                }}
              >
                {text}
              </div>
            ))}
          </div>

          {/* Emergency Delivery - RESTORED */}
          <div
            style={{
              margin: '20px',
              padding: '20px',
              borderRadius: '20px',
              background: 'linear-gradient(135deg, #ff3b30, #ff6b60)',
              color: 'white',
            }}
          >
            <h2 style={{ margin: 0, fontSize: '24px' }}>
              🚑 Emergency Delivery
            </h2>
            <p
              style={{
                marginTop: '10px',
                lineHeight: '1.5',
                marginBottom: '15px',
              }}
            >
              Need urgent medicine or parcel delivery? We deliver as fast as
              possible.
            </p>
            <a href="tel:918085020329" style={{ textDecoration: 'none' }}>
              <button
                style={{
                  background: 'white',
                  color: '#ff3b30',
                  border: 'none',
                  padding: '12px 18px',
                  borderRadius: '12px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                }}
              >
                Request Emergency Delivery
              </button>
            </a>
          </div>

          {/* Customer Reviews - RESTORED */}
          <div style={{ padding: '20px' }}>
            <h2
              style={{ color: 'white', marginBottom: '15px', fontSize: '24px' }}
            >
              ⭐ Customer Reviews
            </h2>
            <div
              style={{
                background: '#1a1a1a',
                padding: '18px',
                borderRadius: '18px',
                marginBottom: '12px',
                color: '#ccc',
                lineHeight: '1.6',
              }}
            >
              “Fast delivery and great service.” <br />
              <span style={{ color: '#ff6b00' }}>— Rahul, Bacheli</span>
            </div>
            <div
              style={{
                background: '#1a1a1a',
                padding: '18px',
                borderRadius: '18px',
                color: '#ccc',
                lineHeight: '1.6',
              }}
            >
              “Medicine delivery was very quick.” <br />
              <span style={{ color: '#ff6b00' }}>— Taiyyab, Bacheli</span>
            </div>
          </div>
        </>
      )}

      {/* ORDERS TAB WITH HISTORY */}
      {activeTab === 'orders' && (
        <div style={{ padding: '20px' }}>
          <div
            style={{
              background: 'linear-gradient(135deg, #1a1a1a, #222)',
              padding: '20px',
              borderRadius: '20px',
              border: '1px solid #2a2a2a',
              marginBottom: '20px',
            }}
          >
            <h2 style={{ color: 'white', marginTop: 0, marginBottom: '10px' }}>
              📍 Live Order Tracking
            </h2>
            <p
              style={{ color: '#aaa', lineHeight: '1.6', marginBottom: '15px' }}
            >
              Track your delivery partner in real-time and get updates on your
              order instantly.
            </p>
            <button
              onClick={() =>
                alert(
                  'Tracking will initialize once your active WhatsApp order is confirmed.'
                )
              }
              style={{
                background: '#ff6b00',
                border: 'none',
                color: 'white',
                padding: '12px 18px',
                borderRadius: '12px',
                fontWeight: 'bold',
                cursor: 'pointer',
              }}
            >
              Track Order
            </button>
          </div>

          {/* 🆕 Order History Section */}
          <h2
            style={{ color: 'white', marginTop: '25px', marginBottom: '15px' }}
          >
            📦 Past Orders
          </h2>
          {isAdmin && (
            <button
              onClick={handleAdminLogout}
              style={{
                background: '#ff3b30',
                color: 'white',
                border: 'none',
                padding: '10px 16px',
                borderRadius: '10px',
                fontWeight: 'bold',
                cursor: 'pointer',
                marginBottom: '15px',
              }}
            >
              🚪 Admin Logout
            </button>
          )}

          {orders.length === 0 ? (
            <div
              style={{
                textAlign: 'center',
                padding: '30px',
                background: '#1a1a1a',
                borderRadius: '15px',
                color: '#888',
              }}
            >
              No orders yet. Your order history will appear here.
            </div>
          ) : (
            orders.map((o) => (
              <div
                key={o.id}
                style={{
                  background: '#1a1a1a',
                  padding: '18px',
                  borderRadius: '16px',
                  marginBottom: '12px',
                  border: '1px solid #2a2a2a',
                }}
              >
                <div
                  style={{
                    color: '#ff6b00',
                    fontWeight: 'bold',
                    fontSize: '18px',
                    marginBottom: '8px',
                  }}
                >
                  ✅ {o.items}
                </div>
                <div
                  style={{
                    color:
                      o.status === 'Pending'
                        ? '#ffd700'
                        : o.status === 'Accepted'
                        ? '#25D366'
                        : o.status === 'Rejected'
                        ? '#ff3b30'
                        : '#00bfff',
                    marginBottom: '8px',
                    fontSize: '13px',
                    fontWeight: 'bold',
                  }}
                >
                  🟠 Status: {o.status}
                </div>
                {o.shop && (
                  <div
                    style={{
                      color: '#ccc',
                      marginBottom: '4px',
                      fontSize: '14px',
                    }}
                  >
                    🏪 {o.shop}
                  </div>
                )}
                {o.address && (
                  <div
                    style={{
                      color: '#ccc',
                      marginBottom: '10px',
                      fontSize: '14px',
                    }}
                  >
                    📍 {o.address}
                  </div>
                )}
                {o.phone && (
                  <div
                    style={{
                      color: '#ccc',
                      marginBottom: '10px',
                      fontSize: '14px',
                    }}
                  >
                    📱 {o.phone}
                  </div>
                )}
                <div
                  style={{
                    color: '#666',
                    fontSize: '12px',
                    borderTop: '1px solid #333',
                    paddingTop: '8px',
                  }}
                >
                  🕒 Ordered on: {o.time}
                </div>
                {isAdmin && (
                  <div
                    style={{
                      display: 'flex',
                      gap: '8px',
                      marginTop: '12px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <button
                      onClick={() => updateOrderStatus(o.id, 'Accepted')}
                      style={{
                        background: '#25D366',
                        color: 'white',
                        border: 'none',
                        padding: '8px 12px',
                        borderRadius: '8px',
                        cursor: 'pointer',
                      }}
                    >
                      Accept
                    </button>

                    <button
                      onClick={() => updateOrderStatus(o.id, 'Rejected')}
                      style={{
                        background: '#ff3b30',
                        color: 'white',
                        border: 'none',
                        padding: '8px 12px',
                        borderRadius: '8px',
                        cursor: 'pointer',
                      }}
                    >
                      Reject
                    </button>

                    <button
                      onClick={() => updateOrderStatus(o.id, 'Delivered')}
                      style={{
                        background: '#007AFF',
                        color: 'white',
                        border: 'none',
                        padding: '8px 12px',
                        borderRadius: '8px',
                        cursor: 'pointer',
                      }}
                    >
                      Delivered
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {/* BECOME A PARTNER TAB - FULL RESTORED */}
      {activeTab === 'partner' && (
        <div style={{ padding: '20px' }}>
          <div
            style={{
              background: '#1a1a1a',
              padding: '20px',
              borderRadius: '20px',
              border: '1px solid #2a2a2a',
              marginBottom: '20px',
            }}
          >
            <h2 style={{ color: 'white', marginTop: 0, marginBottom: '15px' }}>
              🛵 Delivery Partner
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <div
                style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  background: '#ff6b00',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '28px',
                }}
              >
                👨‍🦱
              </div>
              <div>
                <div
                  style={{
                    color: 'white',
                    fontSize: '18px',
                    fontWeight: 'bold',
                  }}
                >
                  Anish Kerketta
                </div>
                <div style={{ color: '#aaa', marginTop: '5px' }}>
                  Your Delivery Partner • Bacheli
                </div>
              </div>
            </div>
          </div>

          <div
            style={{
              background: '#0a0a0a',
              border: '1px dashed #ff6b00',
              padding: '20px',
              borderRadius: '20px',
              textAlign: 'center',
            }}
          >
            <h2 style={{ color: 'white', marginTop: 0 }}>
              Want to Earn with Ghartak?
            </h2>
            <p style={{ color: '#aaa', marginBottom: '20px' }}>
              Become a local delivery partner in Bacheli and make money on your
              own schedule.
            </p>
            <a
              href="https://wa.me/918085020329?text=Hi%20Ghartak%2C%20I%20want%20to%20join%20as%20a%20delivery%20partner"
              target="_blank"
              rel="noreferrer"
            >
              <button
                style={{
                  background: '#ff6b00',
                  color: 'white',
                  border: 'none',
                  padding: '14px 24px',
                  borderRadius: '10px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                }}
              >
                Apply as Rider
              </button>
            </a>
          </div>
        </div>
      )}

      {/* PROFILE TAB */}
      {activeTab === 'profile' && (
        <div style={{ padding: '20px' }}>
          <div
            style={{
              background: '#1a1a1a',
              padding: '20px',
              borderRadius: '20px',
              border: '1px solid #2a2a2a',
            }}
          >
            <h2 style={{ color: 'white', marginTop: 0 }}>👤 My Profile</h2>

            <div style={{ color: '#aaa', marginTop: '15px' }}>
              <p>👤 Name: {customerData?.name || 'Not Set'}</p>
              <p>📱 Mobile: {customerData?.mobile || 'Not Set'}</p>
              <p>📍 Address: {customerData?.address || 'Not Set'}</p>
            </div>

            <hr style={{ borderColor: '#333', margin: '20px 0' }} />

            <a
              href="tel:918085020329"
              style={{
                color: '#ff6b00',
                textDecoration: 'none',
                display: 'block',
                marginBottom: '10px',
              }}
            >
              📞 Customer Support
            </a>

            <div style={{ color: '#aaa', marginBottom: '10px' }}>
              ℹ️ About GHARTAK
            </div>

            <div style={{ color: '#aaa' }}>📜 Terms & Conditions</div>
            <button
              onClick={() => setShowEditProfile(true)}
              style={{
                width: '100%',
                padding: '12px',
                marginTop: '20px',
                background: '#ff6b00',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                fontWeight: 'bold',
                cursor: 'pointer',
              }}
            >
              ✏️ Edit Profile
            </button>
          </div>
        </div>
      )}
      {/* Edit Profile Popup */}
      {showEditProfile && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(0,0,0,0.8)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 2000,
          }}
        >
          <div
            style={{
              background: '#1a1a1a',
              padding: '25px',
              borderRadius: '20px',
              width: '320px',
              border: '1px solid #333',
            }}
          >
            <h2
              style={{
                color: '#ff6b00',
                textAlign: 'center',
                marginTop: 0,
              }}
            >
              ✏️ Edit Profile
            </h2>
            <input
              type="text"
              placeholder="Your Name"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              style={{
                width: '100%',
                padding: '14px',
                borderRadius: '10px',
                border: '1px solid #444',
                background: '#111',
                color: 'white',
                marginBottom: '12px',
                boxSizing: 'border-box',
              }}
            />
            <input
              type="tel"
              placeholder="Mobile Number"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              style={{
                width: '100%',
                padding: '14px',
                borderRadius: '10px',
                border: '1px solid #444',
                background: '#111',
                color: 'white',
                marginBottom: '12px',
                boxSizing: 'border-box',
              }}
            />
            <input
              type="text"
              placeholder="Delivery Address"
              value={deliveryAddress}
              onChange={(e) => setDeliveryAddress(e.target.value)}
              style={{
                width: '100%',
                padding: '14px',
                borderRadius: '10px',
                border: '1px solid #444',
                background: '#111',
                color: 'white',
                marginBottom: '12px',
                boxSizing: 'border-box',
              }}
            />
            <button
              onClick={() => {
                const customer = {
                  name: customerName,
                  mobile: customerPhone,
                  address: deliveryAddress,
                };

                localStorage.setItem(
                  'ghartak_customer',
                  JSON.stringify(customer)
                );

                setCustomerData(customer);
                setCustomerPhone(customerPhone);
                setDeliveryAddress(deliveryAddress);

                setShowEditProfile(false);

                alert('Profile Updated Successfully');
              }}
              style={{
                width: '100%',
                padding: '14px',
                background: '#ff6b00',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                fontWeight: 'bold',
                marginBottom: '10px',
                cursor: 'pointer',
              }}
            >
              Save
            </button>

            <button
              onClick={() => setShowEditProfile(false)}
              style={{
                width: '100%',
                padding: '12px',
                background: '#333',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                cursor: 'pointer',
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
      {/* Customer Login Popup */}
      {showCustomerLogin && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(0,0,0,0.8)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 2000,
          }}
        >
          <div
            style={{
              background: '#1a1a1a',
              padding: '25px',
              borderRadius: '20px',
              width: '320px',
              border: '1px solid #333',
            }}
          >
            <h2
              style={{
                color: '#ff6b00',
                textAlign: 'center',
                marginTop: 0,
              }}
            >
              👤 Customer Login
            </h2>

            <input
              type="text"
              placeholder="Your Name"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              style={{
                width: '100%',
                padding: '14px',
                borderRadius: '10px',
                border: '1px solid #444',
                background: '#111',
                color: 'white',
                marginBottom: '12px',
                boxSizing: 'border-box',
              }}
            />

            <input
              type="tel"
              placeholder="Mobile Number"
              value={loginMobile}
              onChange={(e) => setLoginMobile(e.target.value)}
              style={{
                width: '100%',
                padding: '14px',
                borderRadius: '10px',
                border: '1px solid #444',
                background: '#111',
                color: 'white',
                marginBottom: '15px',
                boxSizing: 'border-box',
              }}
            />
            <input
              type="text"
              placeholder="Delivery Address"
              value={deliveryAddress}
              onChange={(e) => setDeliveryAddress(e.target.value)}
              style={{
                width: '100%',
                padding: '14px',
                borderRadius: '10px',
                border: '1px solid #444',
                background: '#111',
                color: 'white',
                marginBottom: '12px',
                boxSizing: 'border-box',
              }}
            />

            <button
              onClick={handleCustomerLogin}
              style={{
                width: '100%',
                padding: '14px',
                background: '#ff6b00',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                fontWeight: 'bold',
                marginBottom: '10px',
                cursor: 'pointer',
              }}
            >
              Login
            </button>

            <button
              onClick={() => setShowCustomerLogin(false)}
              style={{
                width: '100%',
                padding: '12px',
                background: '#333',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                cursor: 'pointer',
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
      {/* Admin Login Popup */}
      {showAdminLogin && !isAdmin && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(0,0,0,0.8)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 2000,
          }}
        >
          <div
            style={{
              background: '#1a1a1a',
              padding: '25px',
              borderRadius: '20px',
              width: '320px',
              border: '1px solid #333',
            }}
          >
            <h2
              style={{
                color: '#ff6b00',
                marginTop: 0,
                textAlign: 'center',
              }}
            >
              🔐 Admin Login
            </h2>

            <input
              type="password"
              value={adminPin}
              onChange={(e) => setAdminPin(e.target.value)}
              placeholder="Enter PIN"
              style={{
                width: '100%',
                padding: '14px',
                borderRadius: '10px',
                border: '1px solid #444',
                background: '#111',
                color: 'white',
                marginBottom: '15px',
                boxSizing: 'border-box',
              }}
            />

            <button
              onClick={handleAdminLogin}
              style={{
                width: '100%',
                padding: '14px',
                background: '#ff6b00',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                fontWeight: 'bold',
                cursor: 'pointer',
                marginBottom: '10px',
              }}
            >
              Login
            </button>

            <button
              onClick={() => {
                setShowAdminLogin(false);
                setAdminPin('');
              }}
              style={{
                width: '100%',
                padding: '12px',
                background: '#333',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                cursor: 'pointer',
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
      {/* Floating Call Button - RESTORED */}
      <a
        href="tel:918085020329"
        style={{
          position: 'fixed',
          bottom: '90px',
          right: '20px',
          background: '#ff6b00',
          color: 'white',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '28px',
          textDecoration: 'none',
          boxShadow: '0 0 20px rgba(255,107,0,0.5)',
          zIndex: 999,
        }}
      >
        📞
      </a>

      {/* Bottom Navigation Tabs */}
      <div
        style={{
          position: 'fixed',
          bottom: '0',
          left: '0',
          right: '0',
          background: '#111',
          display: 'flex',
          justifyContent: 'space-around',
          padding: '14px 10px',
          borderTop: '1px solid #222',
          boxShadow: '0 -5px 20px rgba(0,0,0,0.4)',
          zIndex: 1000,
        }}
      >
        {[
          { id: 'home', icon: '🏠' },
          { id: 'orders', icon: '📦' },
          { id: 'partner', icon: '🛵' },
          { id: 'profile', icon: '👤' },
        ].map((tab) => (
          <div
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            style={{
              color: activeTab === tab.id ? '#ff6b00' : '#aaa',
              fontSize: '24px',
              background:
                activeTab === tab.id ? 'rgba(255,107,0,0.12)' : 'transparent',
              padding: '10px 18px',
              borderRadius: '14px',
              boxShadow:
                activeTab === tab.id ? '0 0 12px rgba(255,107,0,0.2)' : 'none',
              transition: 'all 0.2s ease',
              transform: activeTab === tab.id ? 'scale(1.15)' : 'scale(1)',
              cursor: 'pointer',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              <div>{tab.icon}</div>

              <div
                style={{
                  fontSize: '11px',
                  fontWeight: 'bold',
                }}
              >
                {tab.id === 'home'
                  ? 'Home'
                  : tab.id === 'orders'
                  ? 'Orders'
                  : tab.id === 'partner'
                  ? 'Partner'
                  : 'Profile'}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
