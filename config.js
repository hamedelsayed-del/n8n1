// ====== إعدادات المتجر: عدّل هنا فقط ======
window.STORE = {
  name: "ركن البن",

  // رابط الـ webhook من n8n (Production URL بعد تفعيل الـ workflow).
  // مثال: https://n8n.example.com/webhook/new-order
  webhookUrl: "https://sfewfsdffdher.app.n8n.cloud/webhook/myshopwithn8n",

  currency: "ج.م",
  shipping: 50, // مصاريف الشحن الثابتة. خليها 0 لو مفيش شحن.

  // المنتجات. hue هو لون الكارت (0 إلى 360). ضيف img: "images/x.jpg" لو عندك صورة.
  products: [
    { id: "p1", name: "بن برازيلي وسط", desc: "تحميص وسط، نكهة شوكولاتة ومكسرات. ١٠٠٠ جرام.", price: 420, category: "بن", hue: 28 },
    { id: "p2", name: "بن حبشي فاتح", desc: "تحميص فاتح، حموضة خفيفة ورائحة فواكه. ٥٠٠ جرام.", price: 290, category: "بن", hue: 12 },
    { id: "p3", name: "بن تركي محوج", desc: "بن ناعم بالحبهان، جاهز للكنكة. ٢٥٠ جرام.", price: 110, category: "بن", hue: 40 },
    { id: "p4", name: "كنكة نحاس", desc: "كنكة نحاس مطروق بمقبض خشب، تكفي ٣ فناجين.", price: 350, category: "أدوات", hue: 170 },
    { id: "p5", name: "مطحنة بن يدوية", desc: "سكاكين سيراميك، تدرج طحن من الناعم للخشن.", price: 780, category: "أدوات", hue: 200 },
    { id: "p6", name: "طقم ٦ فناجين قهوة", desc: "بورسلين أبيض بصحون، مناسب للقهوة التركي.", price: 240, category: "أدوات", hue: 255 }
  ]
};
