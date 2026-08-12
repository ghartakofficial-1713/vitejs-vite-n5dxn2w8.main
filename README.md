function App() {
return (
<div
style={{
        background: 'black',
        minHeight: '100vh',
        color: 'white',
        fontFamily: 'Arial',
        paddingBottom: '80px',
      }} >
{/_ Header _/}
<div
style={{
          padding: '20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }} >
<div>
<h1
style={{
              color: '#ff6b00',
              margin: 0,
              fontSize: '28px',
              fontWeight: 'bold',
            }} >
GHARTAK
</h1>

          <p
            style={{
              color: '#aaa',
              margin: 0,
              fontSize: '14px',
            }}
          >
            📍 Bacheli • Fast Delivery
          </p>
        </div>

        <button
          style={{
            background: '#ff6b00',
            border: 'none',
            padding: '12px 20px',
            borderRadius: '8px',
            fontWeight: 'bold',
          }}
        >
          Login
        </button>
      </div>

      {/* Hero Section */}
      <div style={{ padding: '20px' }}>
        <h2
          style={{
            fontSize: '42px',
            color: '#ffffff',
            textShadow: '0 0 20px rgba(255,107,0,0.4)',
          }}
        >
          Anything Delivered
        </h2>
        <p style={{ color: '#ccc' }}>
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

        <a
          href="https://wa.me/918085020329?text=Hello%20GHARTAK%2C%20I%20want%20to%20place%20an%20order"
          target="_blank"
        >
          <button
            style={{
              marginTop: '20px',
              background: '#25D366',
              boxShadow: '0 0 15px rgba(37,211,102,0.5)',
              color: 'white',
              border: 'none',
              padding: '14px 24px',
              borderRadius: '10px',
              fontSize: '18px',
              fontWeight: 'bold',
              cursor: 'pointer',
            }}
          >
            🛵 Order on WhatsApp
          </button>
        </a>
      </div>
      {/* Order Box */}

      <div
        style={{
          padding: '20px',
        }}
      >
        <input
          type="text"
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

        <textarea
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
            minHeight: '100px',
            boxSizing: 'border-box',
          }}
        ></textarea>
        <a
          href="https://wa.me/918085020329?text=Hello%20GHARTAK%2C%20I%20want%20to%20place%20an%20order"
          target="_blank"
        >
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
            Send Order
          </button>
        </a>
      </div>
      {/* Categories */}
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
          padding: '20px',
        }}
      >
        {[
          '🍔 Food',
          '🛒 Grocery',
          '💊 Medicine',
          '📦 Parcel',
          '🥦 Vegetables',
          '🥛 Milk',
        ].map((item) => (
          <div
            key={item}
            style={{
              background: '#0f0f0f',
              boxShadow: '0 0 15px rgba(255,107,0,0.08)',
              transition: '0.3s',
              padding: '28px 20px',
              borderRadius: '20px',
              textAlign: 'center',
              border: '1px solid rgba(255,107,0,0.15)',
              fontSize: '17px',
              fontWeight: 'bold',
              letterSpacing: '0.5px',
            }}
          >
            {item}
          </div>
        ))}
      </div>
      <div
        style={{
          margin: '20px',
          padding: '20px',
          borderRadius: '18px',
          background: 'linear-gradient(135deg, #ff6b00, #ff8c42)',
          color: 'white',
          boxShadow: '0 0 20px rgba(255,107,0,0.35)',
        }}
      >
        <h3 style={{ margin: 0, fontSize: '24px' }}>🛵 We Deliver Anything</h3>

        <p
          style={{
            marginTop: '10px',
            color: '#fff5ee',
            lineHeight: '1.5',
          }}
        >
          Food, Grocery, Medicine, Parcel and daily essentials delivered fast at
          your doorstep.
        </p>
      </div>
      <div style={{ padding: '20px' }}>
        <h2
          style={{
            color: 'white',
            marginBottom: '15px',
            fontSize: '24px',
          }}
        >
          Why Choose GHARTAK? 🚀
        </h2>

        <div
          style={{
            background: '#1a1a1a',
            padding: '18px',
            borderRadius: '18px',
            marginBottom: '12px',
          }}
        >
          ⚡ Fast Delivery
        </div>

        <div
          style={{
            background: '#1a1a1a',
            padding: '18px',
            borderRadius: '18px',
            marginBottom: '12px',
          }}
        >
          🛵 Local Delivery Partners
        </div>

        <div
          style={{
            background: '#1a1a1a',
            padding: '18px',
            borderRadius: '18px',
          }}
        >
          📦 Order Anything Anytime
        </div>
      </div>
      <div
        style={{
          marginTop: '20px',
          background: 'linear-gradient(135deg, #1a1a1a, #222)',
          padding: '20px',
          borderRadius: '20px',
          border: '1px solid #2a2a2a',
        }}
      >
        <h2
          style={{
            color: 'white',
            marginTop: 0,
            marginBottom: '10px',
          }}
        >
          📍 Live Order Tracking
        </h2>

        <p
          style={{
            color: '#aaa',
            lineHeight: '1.6',
            marginBottom: '15px',
          }}
        >
          Track your delivery partner in real-time and get updates on your order
          instantly.
        </p>

        <button
          style={{
            background: '#ff6b00',
            border: 'none',
            color: 'white',
            padding: '12px 18px',
            borderRadius: '12px',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: '0.3s',
            transform: 'scale(1)',
          }}
        >
          Track Order
        </button>
      </div>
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
        }}
      >
        📞
      </a>
      <div
        style={{
          marginTop: '20px',
          background: '#1a1a1a',
          padding: '20px',
          borderRadius: '20px',
          border: '1px solid #2a2a2a',
        }}
      >
        <h2
          style={{
            color: 'white',
            marginTop: 0,
          }}
        >
          📦 Current Order Status
        </h2>

        <div
          style={{
            marginTop: '15px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            color: '#ccc',
          }}
        >
          <div>✅ Order Confirmed</div>
          <div>🛒 Items Purchased</div>
          <div>🛵 Out for Delivery</div>
          <div>🏠 Delivered</div>
        </div>
      </div>
      <div
        style={{
          margin: '20px',
          padding: '18px',
          borderRadius: '20px',
          background: 'linear-gradient(135deg, #ff6b00, #ff8c42)',
          color: 'white',
          boxShadow: '0 0 20px rgba(255,107,0,0.35)',
        }}
      >
        <h2
          style={{
            margin: 0,
            fontSize: '22px',
          }}
        >
          🎁 Free Delivery Offer
        </h2>

        <p
          style={{
            marginTop: '10px',
            marginBottom: 0,
            lineHeight: '1.5',
          }}
        >
          Get free delivery on your first order above ₹199.
        </p>
      </div>
      <div style={{ padding: '20px' }}>
        <h2
          style={{
            color: 'white',
            marginBottom: '15px',
            fontSize: '24px',
          }}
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
      <div
        style={{
          margin: '20px',
          background: '#1a1a1a',
          padding: '20px',
          borderRadius: '20px',
          border: '1px solid #2a2a2a',
        }}
      >
        <h2
          style={{
            color: 'white',
            marginTop: 0,
            marginBottom: '15px',
          }}
        >
          🛵 Delivery Partner
        </h2>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '15px',
          }}
        >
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
            <div style={{ color: 'white', fontSize: '18px' }}>
              Anish Kerketta
            </div>

            <div style={{ color: '#aaa', marginTop: '5px' }}>
              Your delivery partner
            </div>
          </div>
        </div>
      </div>
      <div
        style={{
          margin: '20px',
          padding: '20px',
          borderRadius: '20px',
          background: 'linear-gradient(135deg, #ff3b30, #ff6b60)',
          color: 'white',
          boxShadow: '0 0 20px rgba(255,59,48,0.35)',
        }}
      >
        <h2
          style={{
            margin: 0,
            fontSize: '24px',
          }}
        >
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
      </div>
      <div
        style={{
          margin: '20px',
          background: '#1a1a1a',
          padding: '20px',
          borderRadius: '20px',
          border: '1px solid #2a2a2a',
          textAlign: 'center',
        }}
      >
        <h2
          style={{
            color: 'white',
            marginTop: 0,
            marginBottom: '10px',
          }}
        >
          ☎️ Customer Support
        </h2>

        <p
          style={{
            color: '#aaa',
            lineHeight: '1.6',
            marginBottom: '15px',
          }}
        >
          Need help with your order? Contact our support anytime.
        </p>

        <a
          href="tel:918085020329"
          style={{
            display: 'inline-block',
            background: '#ff6b00',
            color: 'white',
            padding: '12px 20px',
            borderRadius: '12px',
            textDecoration: 'none',
            fontWeight: 'bold',
          }}
        >
          📞 Call Support
        </a>
      </div>
      {/* Bottom Navigation */}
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
        }}
      >
        <div
          style={{
            color: '#ff6b00',
            fontSize: '26px',
            background: 'rgba(255,107,0,0.12)',
            padding: '10px',
            borderRadius: '14px',
            boxShadow: '0 0 12px rgba(255,107,0,0.4)',
            transition: '0.3s',
          }}
        >
          🏠
        </div>

        <div
          style={{
            color: '#aaa',
            fontSize: '24px',
            padding: '10px',
            borderRadius: '14px',
          }}
        >
          📦
        </div>

        <div
          style={{
            color: '#aaa',
            fontSize: '24px',
            padding: '10px',
            borderRadius: '14px',
          }}
        >
          🛵
        </div>

        <div
          style={{
            color: '#aaa',
            fontSize: '24px',
            padding: '10px',
            borderRadius: '14px',
          }}
        >
          👤
        </div>
      </div>
    </div>

);
}

export default App;
