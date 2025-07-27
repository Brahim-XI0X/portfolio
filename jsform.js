  document.addEventListener("DOMContentLoaded", () => {
    const checkbox = document.getElementById("holo-check");

    // الوضع الحالي من localStorage
    const currentTheme = localStorage.getItem("theme");

    if (currentTheme === "dark") {
      document.body.classList.add("dark-mode");
      checkbox.checked = true;
    }

    checkbox.addEventListener("change", () => {
      if (checkbox.checked) {
        document.body.classList.add("dark-mode");
        localStorage.setItem("theme", "dark");
      } else {
        document.body.classList.remove("dark-mode");
        localStorage.setItem("theme", "light");
      }
    });
  });
document.addEventListener("DOMContentLoaded", () => {
  const checkbox = document.getElementById("holo-check");
  const loaderContainer = document.getElementById("loaderContainer");
  const loginForm = document.getElementById("loginForm");

  const currentTheme = localStorage.getItem("theme");
  if (currentTheme === "dark") {
    document.body.classList.add("dark-mode");
    checkbox.checked = true;
  }

  checkbox.addEventListener("change", () => {
    if (checkbox.checked) {
      document.body.classList.add("dark-mode");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark-mode");
      localStorage.setItem("theme", "light");
    }
  });

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    loginForm.style.display = "none";         // إخفاء الفورم
    loaderContainer.style.display = "flex";   // إظهار اللودر

    setTimeout(() => {
      window.location.href = "home.html";     // الانتقال بعد 3 ثوانٍ
    }, 3000);
  });
});
const checkbox = document.getElementById('checkboxInput');
const audio = document.getElementById('audioPlayer');

checkbox.addEventListener('change', () => {
  if (checkbox.checked) {
    audio.play();
  } else {
    audio.pause();
    audio.currentTime = 0; // تعيد الأغنية للبداية عند الإيقاف
  }
});
const products = [
    { title: "منتج 1", price: 100 },
    { title: "منتج 2", price: 120 },
    { title: "منتج 3", price: 90 },
    { title: "منتج 4", price: 80 },
    { title: "منتج 5", price: 70 },
    { title: "منتج 6", price: 150 },
    { title: "منتج 7", price: 130 },
    { title: "منتج 8", price: 110 }
  ];

  let currentIndex = 0;
  const container = document.getElementById("productsContainer");

  function renderProducts(start) {
    container.innerHTML = ""; // مسح المنتجات الحالية
    const nextProducts = products.slice(start, start + 4);
    nextProducts.forEach(prod => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <div class="card-img"><div class="img"></div></div>
        <div class="card-title">${prod.title}</div>
        <div class="card-price">$${prod.price}</div>
      `;
      container.appendChild(card);
    });
  }

  function showNextProducts() {
    currentIndex += 4;
    if (currentIndex >= products.length) {
      currentIndex = 0; // رجوع للبداية عند نهاية القائمة
    }
    renderProducts(currentIndex);
  }

  // عرض أول 4 منتجات عند التحميل
  renderProducts(0);
  function toggleMenu() {
    const menu = document.getElementById("menu");
    menu.style.display = (menu.style.display === "block") ? "none" : "block";
  }
  const cartButton = document.getElementById("cart-button");
  const cartPanel = document.getElementById("cart-panel");

  cartButton.addEventListener("click", () => {
    cartPanel.style.display = cartPanel.style.display === "block" ? "none" : "block";
  });
   // استهداف كل الأزرار داخل المنتجات
  const productButtons = document.querySelectorAll('.card-btn');

  productButtons.forEach(button => {
    button.addEventListener('click', () => {
      alert('تمت إضافة المنتج إلى السلة!');
      // يمكنك هنا تنفيذ أي عملية أخرى مثل تحديث السلة
    });
  });
    // انتظر حتى يحمل DOM كاملًا
  window.addEventListener('DOMContentLoaded', () => {
    // اختر كل أزرار المنتج
    const buttons = document.querySelectorAll('.card-btn');

    // أضف مستمع حدث لكل زر
    buttons.forEach(button => {
      button.addEventListener('click', () => {
        alert('تم الضغط على زر المنتج!');
        // هنا يمكنك استبدال التنبيه بأي وظيفة تريدها
      });
    });
  });
  const audios = document.getElementById('my-audio');

  document.getElementById('value-1').addEventListener('click', () => {
    audios.play();
  });

  document.getElementById('value-2').addEventListener('click', () => {
    audios.pause();
  });

  document.getElementById('value-3').addEventListener('click', () => {
    audios.currentTime = 0;
    audios.play();
  });
  const audioss = document.getElementById("my-audio");

    document.getElementById("value-1").addEventListener("change", () => {
      audioss.play();
    });

    document.getElementById("value-2").addEventListener("change", () => {
      audioss.pause();
    });

    document.getElementById("value-3").addEventListener("change", () => {
      audioss.currentTime = 0;
      audioss.play();
    });