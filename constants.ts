export const APP_CONFIG = {
  project_name: "Jihane Visual Lab ⭐",
  signature: "الأستاذة جيهان بوسعيد",
};

export const OPTIONS = {
  imageGroups: [
    "الصور التفسيرية التعليمية",
    "الصور التنظيمية للأفكار",
    "صور التعلم بالكتابة",
    "صور الأنشطة والتطبيقات",
    "الصور السردية والتربوية",
    "الصور المرجعية والملصقات",
    "الصور التعليمية الرقمية الحديثة",
    "مجلة كرتونية"
  ],
  imageSubtypes: {
    "الصور التفسيرية التعليمية": ["إنفوغرافيك تعليمي","مخطط توضيحي","رسم تسلسلي","جدول توضيحي","مخطط مقارنة","خط زمني تعليمي"],
    "الصور التنظيمية للأفكار": ["خارطة ذهنية","خريطة مفاهيم","مخطط انسيابي","مخطط شجري","جدول تنظيم أفكار"],
    "صور التعلم بالكتابة": ["ورقة كتابة بخط اليد","تدريب على الحروف","كتابة بالقلم","نموذج إجابة بخط يدوي","ورقة إملاء","سطر تعليمي موجه بالأسهم"],
    "صور الأنشطة والتطبيقات": ["ورقة عمل تعليمية","تمارين مصورة","وضعية إدماجية مصورة","نشاط تلوين تعليمي","قصّ وتركيب (Cut & Paste)"],
    "الصور السردية والتربوية": ["قصة تعليمية مصورة","مشهد تربوي","موقف تعليمي","كوميكس تعليمي","شخصيات تعليمية"],
    "الصور المرجعية والملصقات": ["ملصق تعليمي","بطاقة مفاهيم","لوحة حائط القسم","جدول قواعد","ملخص بصري"],
    "الصور التعليمية الرقمية الحديثة": ["كرتوني","ثلاثي الأبعاد","Pixar Style","مرسوم باليد","Chalkboard","Flat Design"],
    "مجلة كرتونية": ["2 خانات (Panels)", "4 خانات (Panels)", "6 خانات (Panels)", "8 خانات (Panels)", "10 خانات (Panels)"]
  } as Record<string, string[]>,
  targetGroups: ["أطفال","تلاميذ","مراهقون","تعليم عام"],
  ages: ["3–6","6–9","9–12","12–15","15–18","+18"],
  languages: ["العربية","الفرنسية","الإنجليزية"],
  fonts: {
    "العربية": ["خط عربي تعليمي واضح","خط يدوي","خط أطفال"],
    "الفرنسية": ["Arial","Times New Roman","Comic Sans"],
    "الإنجليزية": ["Arial","Times New Roman","Comic Sans"]
  } as Record<string, string[]>,
  // Visual Settings Options
  visualStyles: [
    "Pop-Up Book (كتاب ثلاثي الأبعاد بارز)",
    "Paper Cut (فن قص الورق / طبقات ورقية)",
    "Scientific Art (فن علمي توضيحي دقيق)",
    "Scientific 3D (رسم علمي ثلاثي الأبعاد)",
    "Medical Anatomy CGI (تشريح طبي ثلاثي الأبعاد)",
    "Miniature / Diorama (مجسم مصغر)",
    "Comic Book Style (أسلوب قصص مصورة / كوميكس)",
    "الصلصال (Claymation / Clay Style)",
    "Cyberpunk (سايبربانك / مستقبلي)",
    "Storybook Style (رسوم قصص الأطفال)",
    "Isometric (منظور أيزومتري 3D)",
    "Digital Art (رسم رقمي حديث / Digital)",
    "تعليمي احترافي",
    "كرتوني",
    "ثلاثي الأبعاد",
    "Pixar Style",
    "مرسوم باليد",
    "Chalkboard",
    "الواقعية (Realistic/Photorealistic)",
    "رسمة اليد (Hand Draw/Sketch/Pencil)",
    "الرسم الرقمي (Digital Painting)",
    "الانطباعية (Impressionism)",
    "التجريدية (Abstract/Surreal)",
    "النمط الفكتوري",
    "النمط الكلاسيكي",
    "Pop Art",
    "Vintage/Retro",
    "Silhouette/Flat/Minimalist",
    "النمط التجريدي الرقمي (Glitch Art)",
    "الغرافيتي",
    "Aqua Watercolor",
    "النمط الهزلي (Meme Style)",
    "Realistic/Ultra Realistic"
  ],
  sizes: [
    "A4 عمودي",
    "A4 أفقي",
    "A3",
    "16:9",
    "قابل للطباعة ✅",
    "A4 عمودي قابل للطباعة",
    "A4 أفقي قابل للطباعة",
    "9:16",
    "1:1"
  ],
  colors: [
    "ألوان تعليمية هادئة",
    "جذابة للأطفال",
    "رسمية",
    "أبيض وأسود",
    "نابضة",
    "متدرجة"
  ],
  lighting: ["ناعمة","صفية","واضحة عالية التباين"],
  resolutions: [
    "HD",
    "300 DPI للطباعة",
    "Ultra detailed",
    "1K",
    "2K",
    "4K",
    "Ultra HD"
  ]
};

export const FEATURED_STYLES = [
  "Pop-Up Book (كتاب ثلاثي الأبعاد بارز)",
  "Paper Cut (فن قص الورق / طبقات ورقية)",
  "Scientific Art (فن علمي توضيحي دقيق)",
  "Scientific 3D (رسم علمي ثلاثي الأبعاد)",
  "Medical Anatomy CGI (تشريح طبي ثلاثي الأبعاد)",
  "Miniature / Diorama (مجسم مصغر)",
  "Comic Book Style (أسلوب قصص مصورة / كوميكس)",
  "الصلصال (Claymation / Clay Style)",
  "Cyberpunk (سايبربانك / مستقبلي)",
  "Storybook Style (رسوم قصص الأطفال)",
  "Isometric (منظور أيزومتري 3D)",
  "Digital Art (رسم رقمي حديث / Digital)"
];

export const STYLE_CATEGORIES = {
  "الكل": [], // empty means all
  "الستايلات الجديدة ⭐": FEATURED_STYLES,
  "علمي وطبي 🔬": [
    "Scientific Art (فن علمي توضيحي دقيق)",
    "Scientific 3D (رسم علمي ثلاثي الأبعاد)",
    "Medical Anatomy CGI (تشريح طبي ثلاثي الأبعاد)",
    "Isometric (منظور أيزومتري 3D)",
    "تعليمي احترافي"
  ],
  "مجسم و ثلاثي الأبعاد 🧊": [
    "Pop-Up Book (كتاب ثلاثي الأبعاد بارز)",
    "Paper Cut (فن قص الورق / طبقات ورقية)",
    "Miniature / Diorama (مجسم مصغر)",
    "الصلصال (Claymation / Clay Style)",
    "ثلاثي الأبعاد",
    "Pixar Style",
    "Isometric (منظور أيزومتري 3D)"
  ],
  "قصص ورسوم 📚": [
    "Comic Book Style (أسلوب قصص مصورة / كوميكس)",
    "Storybook Style (رسوم قصص الأطفال)",
    "كرتوني",
    "مرسوم باليد",
    "النمط الهزلي (Meme Style)"
  ],
  "رقمي وفني 🎨": [
    "Digital Art (رسم رقمي حديث / Digital)",
    "Cyberpunk (سايبربانك / مستقبلي)",
    "الرسم الرقمي (Digital Painting)",
    "Pop Art",
    "Aqua Watercolor",
    "Chalkboard",
    "الواقعية (Realistic/Photorealistic)"
  ]
} as Record<string, string[]>;

export const INITIAL_STATE = {
  imageGroup: "",
  imageSubtype: "",
  content: "",
  targetGroup: "",
  age: "",
  language: "",
  font: "",
  customFont: "",
  visualStyle: "",
  size: "",
  colors: "",
  lighting: "",
  resolution: "",
  extras: ""
};