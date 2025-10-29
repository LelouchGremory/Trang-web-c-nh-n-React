import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';

/* CSS STYLES */
const GlobalStyles = () => (
  <style>{`
    /* Cho hiệu ứng bong bóng nền */
    .bubbles-background {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(180deg, #d3cce3 0%, #e9e4f0 100%);
      overflow: hidden;
      z-index: -1;
    }

    .bubble {
      position: absolute;
      bottom: -100px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.4);
      box-shadow: 0 0 10px rgba(255, 255, 255, 0.6);
      animation: bubble-up 15s linear infinite;
    }

    @keyframes bubble-up {
      0% {
        transform: translateY(0) scale(1);
        opacity: 0;
      }
      20% { opacity: 1; }
      100% {
        transform: translateY(-100vh) scale(1.5);
        opacity: 0;
      }
    }


    *{box-sizing:border-box;margin:0;padding:0}
    body{
      font-family:Inter,system-ui,Segoe UI,Roboto,"Helvetica Neue",Arial;
      color:#0f172a;
    }

    /* Landing */
    #landing{
      height:100vh;display:flex;align-items:center;justify-content:center;
      /* LƯU Ý: Bạn cần đặt file IMG_4744.JPG vào trong thư mục 'public' 
        của dự án React để đường dẫn này hoạt động.
      */
      background:url("/IMG_4744.JPG") center/cover no-repeat;position:relative;overflow:hidden;
    }
    #landing::before{content:"";position:absolute;inset:0;background:rgba(0,0,0,0.38);}
    .landing-content{position:relative;z-index:2;text-align:center;color:#fff;padding:20px}
    .landing-content h1{font-size:2.1rem;margin-bottom:8px;text-shadow:0 6px 18px rgba(0,0,0,0.35)}
    .landing-content p{opacity:0.95;margin-bottom:18px}
    #viewMoreBtn{
      padding:10px 22px;border-radius:10px;border:0;background:#fff;color:#123f7a;font-weight:700;cursor:pointer;
      box-shadow:0 6px 18px rgba(0,0,0,0.18);transition:transform .25s,background .2s
    }
    #viewMoreBtn:hover{transform:translateY(-3px);background:#e6f0ff}

    .hidden{display:none !important}
    .fade-out{opacity:0;transform:translateY(-10px);transition:opacity .6s ease,transform .6s ease}

    /* Main */
    main{
      padding:34px 20px;
      animation:fadeIn .6s ease;
      background: transparent;
      position: relative;
      z-index: 0;
    }
    @keyframes fadeIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}

    .intro-section{text-align:center;margin-bottom:24px}
    .intro-section h1{font-size:1.8rem;margin-bottom:8px;color:#0f172a}
    .intro-section p{font-size:1rem;color:#1e293b}

    /* Exchange */
    .exchange-section{
      width:340px;margin:0 auto;
      background:#fff;
      padding:20px;border-radius:12px;box-shadow:0 8px 24px rgba(2,6,23,0.08);text-align:center;
      position: relative;
      z-index: 1;
    }
    .converter{display:flex;justify-content:space-between;margin-top:12px}
    .input-group{display:flex;flex-direction:column;align-items:flex-start}
    .input-group label { margin-bottom: 4px; font-size: 14px; }
    .input-group input{padding:8px;border-radius:8px;border:1px solid #e2e8f0;width:140px}
    #refreshBtn{margin-top:12px;padding:8px 14px;border-radius:8px;border:0;background:#0f172a;color:#fff;cursor:pointer}
    #refreshBtn:hover{opacity:0.95}

    /* Weather */
    .weather-section{
      margin-top:30px;
      padding:10px 6px;
      text-align:center;
      background: transparent;
      position: relative;
      z-index: 1;
    }
    .weather-container{
      display:flex;flex-direction:row;gap:16px;justify-content:center;align-items:stretch;
      overflow-x:auto;padding:10px 6px;
    }
    .weather-card{
      min-width:170px;max-width:170px;background:linear-gradient(180deg,#dbeafe,#93c5fd);
      border-radius:16px;padding:12px;box-shadow:0 8px 18px rgba(2,6,23,0.08);
      display:flex;flex-direction:column;align-items:center;justify-content:flex-start;text-align:center;
      position: relative;
      z-index: 1;
      /* HIỆU ỨNG MƯỢT MÀ HƠN */
      transition: transform 0.3s ease, box-shadow 0.3s ease;
      cursor: pointer;
    }

    /* HIỆU ỨNG KHI DI CHUỘT QUA */
    .weather-card:hover {
      transform: translateY(-5px); /* Nhấc thẻ lên một chút */
      box-shadow: 0 12px 24px rgba(2,6,23,0.12); /* Tăng độ đậm của bóng đổ */
    }

    .weather-card img{width:100%;height:110px;object-fit:contain}
    .weather-card h3{margin-top:8px;font-size:14px;color:#07203a}
    .weather-card p{margin-top:6px;font-size:13px;color:#07345a}

    @media (max-width:640px){
      .weather-card{min-width:150px;max-width:150px}
      #landing h1{font-size:1.6rem}
    }

    /* ========== PHẦN CSS MỚI THÊM VÀO ========== */
    .contact-button {
      position: fixed;
      bottom: 25px;
      right: 25px;
      background-color: #0078D4; /* Màu xanh Outlook */
      color: white;
      padding: 10px 15px;
      border-radius: 25px; /* Bo tròn hơn */
      border: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 8px; /* Khoảng cách giữa icon và chữ */
      font-weight: 600;
      font-family: Inter, system-ui, Segoe UI, Roboto, "Helvetica Neue", Arial;
      z-index: 1000;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      transition: all 0.3s ease;
    }
    
    .contact-button:hover {
      background-color: #005a9e; /* Màu đậm hơn khi hover */
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
    }

    /* Icon bên trong nút */
    .contact-button svg {
      width: 18px;
      height: 18px;
      stroke: white; /* Đảm bảo icon màu trắng */
    }

    .contact-button span {
      transition: all 0.3s ease;
    }
    /* ========================================= */
  `}</style>
);

/* HIỆU ỨNG BONG BÓNG */
const BubblesBackground = () => {
  const containerRef = useRef(null);
  const numBubbles = 20;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const createBubble = () => {
      const bubble = document.createElement("div");
      bubble.classList.add("bubble");

      const size = Math.random() * 60 + 20;
      bubble.style.width = `${size}px`;
      bubble.style.height = `${size}px`;
      bubble.style.left = `${Math.random() * 100}%`;
      
      const animationDuration = Math.random() * 10 + 10;
      bubble.style.animationDuration = `${animationDuration}s`;
      bubble.style.animationDelay = `${Math.random() * 10}s`;

      container.appendChild(bubble);

      const handleAnimationEnd = () => {
        bubble.remove();
        createBubble();
      };
      
      bubble.addEventListener('animationend', handleAnimationEnd);
      
      // Trả về một hàm cleanup để gỡ bỏ event listener
      return () => {
        bubble.removeEventListener('animationend', handleAnimationEnd);
        bubble.remove();
      };
    };

    const cleanupFns = [];
    for (let i = 0; i < numBubbles; i++) {
      cleanupFns.push(createBubble());
    }
    
    // Hàm cleanup của useEffect
    return () => {
      cleanupFns.forEach(fn => fn && fn());
    };
  }, []); // Mảng dependency rỗng, chỉ chạy 1 lần khi mount

  return <div ref={containerRef} className="bubbles-background"></div>;
};

/* TỶ GIÁ */
const ExchangeRate = () => {
  const [currentRate, setCurrentRate] = useState(0);
  const [rateText, setRateText] = useState("Đang tải...");
  const [usdInput, setUsdInput] = useState("");

  // Dùng useCallback để hàm fetch không bị tạo lại mỗi lần render
  const fetchExchangeRate = useCallback(async () => {
    setRateText("Đang tải...");
    try {
      const res = await fetch("https://open.er-api.com/v6/latest/USD");
      const data = await res.json();
      
      if (data?.rates?.VND) {
        const rate = data.rates.VND;
        setCurrentRate(rate);
        const formattedRate = Math.trunc(rate).toLocaleString('de-DE');
        setRateText(`1 USD = ${formattedRate} VND`);
      } else {
        setRateText("Không có dữ liệu tỷ giá");
      }
    } catch {
      setRateText("Lỗi khi tải tỷ giá");
    }
  }, []); // Mảng dependency rỗng, hàm này không phụ thuộc vào state/props nào

  // Dùng useEffect để gọi API khi component được mount
  useEffect(() => {
    fetchExchangeRate();
  }, [fetchExchangeRate]); // Phụ thuộc vào hàm fetchExchangeRate

  // Dùng useMemo để tính toán giá trị VND, chỉ tính lại khi usdInput hoặc currentRate thay đổi
  const vndOutput = useMemo(() => {
    const usd = parseFloat(usdInput);
    if (!isNaN(usd) && currentRate) {
      const vndValue = usd * currentRate;
      return Math.trunc(vndValue).toLocaleString('de-DE');
    }
    return "";
  }, [usdInput, currentRate]);

  return (
    <section className="exchange-section">
      <h2>Tỷ giá USD/VND</h2>
      <p id="rate">{rateText}</p>
      <div className="converter">
        <div className="input-group">
          <label htmlFor="usdInput">USD:</label>
          <input 
            id="usdInput" 
            type="number" 
            placeholder="Nhập USD" 
            value={usdInput}
            onChange={(e) => setUsdInput(e.target.value)}
          />
        </div>
        <div className="input-group">
          <label htmlFor="vndOutput">VND:</label>
          <input 
            id="vndOutput" 
            type="text" 
            readOnly 
            value={vndOutput}
          />
        </div>
      </div>
      <button id="refreshBtn" onClick={fetchExchangeRate}>Làm mới</button>
    </section>
  );
};

/* THỜI TIẾT */

// Định nghĩa icon map bên ngoài component
const weatherIcons = {
  0: "wi-day-sunny",
  1: "wi-day-cloudy", 
  2: "wi-cloudy", 
  3: "wi-cloudy-gusts",
  45: "wi-fog", 
  48: "wi-fog", 
  51: "wi-sprinkle", 
  53: "wi-sprinkle", 
  55: "wi-sprinkle",
  61: "wi-rain", 
  63: "wi-rain", 
  65: "wi-rain-wind", 
  66: "wi-sleet", 
  67: "wi-sleet",
  71: "wi-snow", 
  73: "wi-snow", 
  75: "wi-snow", 
  77: "wi-snow",
  80: "wi-showers", 
  81: "wi-showers", 
  82: "wi-showers",
  85: "wi-snow", 
  86: "wi-snow", 
  95: "wi-thunderstorm", 
  96: "wi-thunderstorm", 
  99: "wi-thunderstorm"
};

const Weather = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      setError(null);
      try {
        const url = "https://api.open-meteo.com/v1/forecast?latitude=10.762622&longitude=106.660172&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto";
        const res = await fetch(url);
        const data = await res.json();

        if (!data?.daily) {
          setError("Không có dữ liệu thời tiết");
        } else {
          setWeatherData(data.daily);
        }
      } catch {
        setError("Lỗi khi tải dữ liệu thời tiết");
      }
      setLoading(false);
    };

    fetchWeather();
  }, []); // Mảng dependency rỗng, chỉ chạy 1 lần khi mount

  const renderWeatherContent = () => {
    if (loading) {
      return <p>Đang tải...</p>;
    }
    if (error) {
      return <p>{error}</p>;
    }
    if (!weatherData) {
      return <p>Không có dữ liệu.</p>;
    }

    const { time, temperature_2m_max, temperature_2m_min, weathercode } = weatherData;
    const days = Math.min(7, time.length);

    // Dùng map để render danh sách thay vì DOM manipulation
    return time.slice(0, days).map((dateStr, i) => {
      const code = weathercode[i];
      const iconName = weatherIcons[code] || "wi-na";
      const iconUrl = `https://cdn.jsdelivr.net/gh/erikflowers/weather-icons/svg/${iconName}.svg`;
      const [year, month, day] = dateStr.split("-");
      const formattedDate = `${day}/${month}/${year}`;

      return (
        <div className="weather-card" key={dateStr}>
          <img 
            src={iconUrl} 
            alt={`Thời tiết ${code}`} 
            style={{ filter: "invert(15%) sepia(20%) saturate(2500%) hue-rotate(180deg) brightness(90%) contrast(90%)" }} 
          />
          <h3>{formattedDate}</h3>
          <p>Thấp: {Number(temperature_2m_min[i]).toFixed(1)}°C</p>
          <p>Cao: {Number(temperature_2m_max[i]).toFixed(1)}°C</p>
        </div>
      );
    });
  };

  return (
    <section className="weather-section">
      <h2>Dự báo thời tiết 7 ngày tại Thành phố Hồ Chí Minh</h2>
      <div id="weatherContainer" className="weather-container">
        {renderWeatherContent()}
      </div>
    </section>
  );
};

/* NÚT LIÊN HỆ */
const ContactButton = () => {
  const [buttonText, setButtonText] = useState("LIÊN HỆ");
  const email = "21130224@student.hcmus.edu.vn";

  const handleCopy = () => {
    // Nếu đang hiển thị "Đã sao chép!", không làm gì cả
    if (buttonText === "Đã sao chép!") {
      return;
    }
    
    navigator.clipboard.writeText(email).then(() => {
      // Thành công
      setButtonText("Đã sao chép!");
      
      // Quay lại text "LIÊN HỆ" sau 2 giây
      setTimeout(() => {
        setButtonText("LIÊN HỆ");
      }, 2000);
    }).catch(err => {
      // Thất bại
      console.error("Lỗi khi sao chép: ", err);
      setButtonText("Lỗi!");
      setTimeout(() => {
        setButtonText("LIÊN HỆ");
      }, 2000);
    });
  };

  // Đây là icon SVG cho cái mail
  const MailIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
      <polyline points="22,6 12,13 2,6"></polyline>
    </svg>
  );
  
  return (
    <button className="contact-button" onClick={handleCopy}>
      <MailIcon />
      <span>{buttonText}</span>
    </button>
  );
};


/* LANDING PAGE */
const Landing = ({ onViewMore, className }) => (
  <section id="landing" className={className}>
    <div className="landing-content">
      <h1>Hola! Đây là trang web của Khang Nhi</h1>
      <p>Mình đến từ lớp chuyên ngành Vật lý Tin học, đây là bài tập về nhà của mình</p>
      <button id="viewMoreBtn" onClick={onViewMore}>XEM THÊM</button>
    </div>
  </section>
);

/* NỘI DUNG CHÍNH */
const MainContent = ({ className, ...props }) => (
  <main id="mainContent" className={className} {...props}>
    <section className="intro-section">
      <h1>Hola! Đây là trang web của Khang Nhi</h1>
      <p>Mình đến từ lớp chuyên ngành Vật lý Tin học, đây là bài tập về nhà của mình</p>
    </section>

    <ExchangeRate />
    <Weather />
  </main>
);

/* APP CHÍNH */
function App() {
  const [showMain, setShowMain] = useState(false);
  const [isLandingFading, setLandingFading] = useState(false);
  const [isLandingHidden, setLandingHidden] = useState(false);

  const handleViewMore = () => {
    setLandingFading(true); // Bắt đầu hiệu ứng fade-out

    // Sau khi hiệu ứng (600ms) kết thúc, ẩn landing và hiện main
    setTimeout(() => {
      setLandingHidden(true);
      setShowMain(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 600);
  };
  
  const landingClassName = `${isLandingFading ? "fade-out" : ""} ${isLandingHidden ? "hidden" : ""}`;
  const mainClassName = !showMain ? "hidden" : "";
  const mainAriaHidden = !showMain ? "true" : "false";

  return (
    <React.Fragment>
      <GlobalStyles />
      <BubblesBackground />

      <Landing 
        onViewMore={handleViewMore}
        className={landingClassName}
      />
      
      <MainContent 
        className={mainClassName}
        aria-hidden={mainAriaHidden}
      />

      {/* Nút này sẽ chỉ hiện lên khi `showMain` là true */}
      {showMain && <ContactButton />}

    </React.Fragment>
  );
}

export default App;