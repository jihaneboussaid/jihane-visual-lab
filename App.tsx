import React, { useState, useRef, useEffect } from 'react';
import { 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  Copy, 
  RefreshCcw, 
  Image as ImageIcon,
  Palette,
  Type,
  Users,
  Lightbulb,
  MonitorPlay,
  Settings2,
  FileText
} from 'lucide-react';
import { APP_CONFIG, OPTIONS, INITIAL_STATE, FEATURED_STYLES, STYLE_CATEGORIES } from './constants';
import { FormData } from './types';
import { StepIndicator } from './components/StepIndicator';
import { enhancePrompt, generateImagePreview } from './services/geminiService';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<FormData>(INITIAL_STATE);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [enhancedPrompt, setEnhancedPrompt] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [styleCategory, setStyleCategory] = useState<string>("الستايلات الجديدة ⭐");
  const [styleSearch, setStyleSearch] = useState<string>("");

  const steps = [
    { title: "نوع الصورة", icon: <ImageIcon className="w-6 h-6" /> },
    { title: "التفصيل الفرعي", icon: <Settings2 className="w-6 h-6" /> },
    { title: "الموضوع", icon: <FileText className="w-6 h-6" /> },
    { title: "الفئة المستهدفة", icon: <Users className="w-6 h-6" /> },
    { title: "العمر", icon: <Users className="w-6 h-6" /> }, // Reusing icon, minor
    { title: "اللغة", icon: <Type className="w-6 h-6" /> },
    { title: "نوع الخط", icon: <Type className="w-6 h-6" /> },
    { title: "خط مخصص", icon: <Type className="w-6 h-6" /> },
    { title: "الإعدادات البصرية", icon: <Palette className="w-6 h-6" /> },
    { title: "النتيجة", icon: <Sparkles className="w-6 h-6" /> },
  ];

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(curr => curr + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(curr => curr - 1);
    }
  };

  // Construct the final string based on the template
  const generateFinalString = () => {
    const fontToUse = formData.customFont ? formData.customFont : formData.font;
    return `أنشئ صورة تعليمية من نوع ${formData.imageGroup} ← ${formData.imageSubtype}، الموضوع: ${formData.content}، الفئة العمرية: ${formData.targetGroup} (${formData.age})، اللغة: ${formData.language}، الخط: ${fontToUse}، ستايل: ${formData.visualStyle}، الحجم: ${formData.size}، الألوان: ${formData.colors}، الإضاءة: ${formData.lighting}، الدقة: ${formData.resolution}، إضافات: ${formData.extras || 'لا يوجد'}.\nPrepared by ${APP_CONFIG.signature}`;
  };

  const finalString = generateFinalString();

  const handleCopy = () => {
    navigator.clipboard.writeText(finalString);
    alert("تم نسخ النص بنجاح!");
  };

  const handleEnhanceWithGemini = async () => {
    setIsEnhancing(true);
    const enhanced = await enhancePrompt(finalString);
    setEnhancedPrompt(enhanced);
    setIsEnhancing(false);
  };

  const handleGenerateImage = async () => {
    if (!process.env.API_KEY) {
        alert("يرجى التأكد من إعداد مفتاح API في البيئة.");
        return;
    }
    setIsGeneratingImage(true);
    // Use enhanced prompt if available, otherwise translate the Arabic one roughly or pass it directly (Gemini understands Arabic)
    const promptToUse = enhancedPrompt || finalString; 
    const imgData = await generateImagePreview(promptToUse);
    setGeneratedImage(imgData);
    setIsGeneratingImage(false);
  };

  // Render Logic based on steps
  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-4">
            <label className="block text-lg font-medium text-blue-200 mb-2">اختر نوع الصورة التعليمية</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {OPTIONS.imageGroups.map((group) => (
                <button
                  key={group}
                  onClick={() => {
                    handleInputChange('imageGroup', group);
                    // Reset subtype when group changes
                    handleInputChange('imageSubtype', '');
                    handleNext();
                  }}
                  className={`p-4 rounded-xl text-right border transition-all duration-300 ${
                    formData.imageGroup === group
                      ? 'bg-blue-800 border-yellow-400 text-white shadow-[0_0_15px_rgba(234,179,8,0.3)] ring-1 ring-yellow-400'
                      : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700 hover:border-slate-500'
                  }`}
                >
                  {group}
                </button>
              ))}
            </div>
          </div>
        );

      case 1:
        const subtypes = formData.imageGroup ? OPTIONS.imageSubtypes[formData.imageGroup] : [];
        return (
          <div className="space-y-4">
            <label className="block text-lg font-medium text-blue-200 mb-2">
              نوع فرعي لـ: <span className="text-yellow-400 font-bold">{formData.imageGroup}</span>
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {subtypes.map((sub) => (
                <button
                  key={sub}
                  onClick={() => {
                    handleInputChange('imageSubtype', sub);
                    handleNext();
                  }}
                  className={`p-4 rounded-xl text-right border transition-all duration-300 ${
                    formData.imageSubtype === sub
                    ? 'bg-blue-800 border-yellow-400 text-white shadow-[0_0_15px_rgba(234,179,8,0.3)] ring-1 ring-yellow-400'
                    : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700 hover:border-slate-500'
                  }`}
                >
                  {sub}
                </button>
              ))}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <label className="block text-lg font-medium text-blue-200 mb-2">الموضوع والتفاصيل</label>
            <textarea
              value={formData.content}
              onChange={(e) => handleInputChange('content', e.target.value)}
              placeholder="اكتب هنا الموضوع، الفكرة التعليمية وأي تفاصيل إضافية..."
              className="w-full h-40 p-4 rounded-xl bg-slate-800 border-slate-600 text-white focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 outline-none resize-none"
            />
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <label className="block text-lg font-medium text-blue-200 mb-2">الفئة المستهدفة</label>
            <div className="flex flex-wrap gap-3">
              {OPTIONS.targetGroups.map((tg) => (
                <button
                  key={tg}
                  onClick={() => handleInputChange('targetGroup', tg)}
                  className={`px-6 py-3 rounded-full text-lg font-medium transition-all ${
                    formData.targetGroup === tg
                      ? 'bg-blue-800 border border-yellow-400 text-white shadow-[0_0_15px_rgba(234,179,8,0.3)]'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {tg}
                </button>
              ))}
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-4">
            <label className="block text-lg font-medium text-blue-200 mb-2">العمر</label>
            <div className="flex flex-wrap gap-3">
              {OPTIONS.ages.map((age) => (
                <button
                  key={age}
                  onClick={() => handleInputChange('age', age)}
                  className={`px-6 py-3 rounded-full text-lg font-medium transition-all ${
                    formData.age === age
                      ? 'bg-blue-800 border border-yellow-400 text-white shadow-[0_0_15px_rgba(234,179,8,0.3)]'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {age}
                </button>
              ))}
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-4">
            <label className="block text-lg font-medium text-blue-200 mb-2">لغة الكتابة</label>
            <div className="flex flex-wrap gap-3">
              {OPTIONS.languages.map((lang) => (
                <button
                  key={lang}
                  onClick={() => {
                    handleInputChange('language', lang);
                    handleInputChange('font', ''); // Reset font
                  }}
                  className={`px-6 py-3 rounded-full text-lg font-medium transition-all ${
                    formData.language === lang
                      ? 'bg-blue-800 border border-yellow-400 text-white shadow-[0_0_15px_rgba(234,179,8,0.3)]'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>
        );

      case 6:
        const fonts = formData.language ? OPTIONS.fonts[formData.language] : [];
        if (fonts.length === 0) return <div className="text-red-400">يرجى اختيار اللغة أولاً</div>;
        return (
          <div className="space-y-4">
            <label className="block text-lg font-medium text-blue-200 mb-2">نوع الخط ({formData.language})</label>
            <div className="grid grid-cols-1 gap-3">
              {fonts.map((f) => (
                <button
                  key={f}
                  onClick={() => handleInputChange('font', f)}
                  className={`p-4 rounded-xl text-right border transition-all ${
                    formData.font === f
                      ? 'bg-blue-800 border-yellow-400 text-white shadow-[0_0_15px_rgba(234,179,8,0.3)]'
                      : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        );

      case 7:
        return (
          <div className="space-y-4">
            <label className="block text-lg font-medium text-blue-200 mb-2">خط اختياري (اختياري)</label>
            <input
              type="text"
              value={formData.customFont}
              onChange={(e) => handleInputChange('customFont', e.target.value)}
              placeholder="اكتب اسم الخط هنا إذا أردت استخدام خط خاص..."
              className="w-full p-4 rounded-xl bg-slate-800 border-slate-600 text-white focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 outline-none"
            />
            <p className="text-slate-400 text-sm">اترك هذا الحقل فارغاً لاستخدام اختيار الخط السابق.</p>
          </div>
        );

      case 8:
        return (
          <div className="space-y-6">
             <div className="border-b border-slate-700 pb-3 flex flex-wrap items-center justify-between gap-2">
               <h3 className="text-xl font-bold text-yellow-400 flex items-center gap-2">
                 <Palette className="w-5 h-5" />
                 الإعدادات البصرية والستايلات
               </h3>
               {formData.visualStyle && (
                 <span className="text-xs bg-yellow-400/20 text-yellow-300 border border-yellow-400/40 px-3 py-1 rounded-full font-medium flex items-center gap-1 shadow-sm">
                   <CheckCircle2 className="w-3.5 h-3.5 text-yellow-400" />
                   الستايل: {formData.visualStyle}
                 </span>
               )}
             </div>

             {/* Visual Style Grid Selector */}
             <div>
                <label className="block text-sm font-medium text-slate-200 mb-2">
                  اختر ستايل الصورة البصري:
                </label>

                {/* Style Search Input */}
                <div className="mb-3">
                  <input
                    type="text"
                    placeholder="ابحث عن ستايل (مثال: pop up, paper cut, تشريح, صلصال, isometric...)"
                    value={styleSearch}
                    onChange={(e) => setStyleSearch(e.target.value)}
                    className="w-full p-2.5 text-sm bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-400 focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 outline-none"
                  />
                </div>

                {/* Category Filter Tabs */}
                {!styleSearch && (
                  <div className="flex flex-wrap gap-2 mb-3 overflow-x-auto pb-1">
                    {Object.keys(STYLE_CATEGORIES).map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setStyleCategory(cat)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                          styleCategory === cat
                            ? 'bg-yellow-500 text-slate-950 font-bold shadow-md'
                            : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                )}

                {/* Style Buttons Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-64 overflow-y-auto p-2 bg-slate-950/60 rounded-xl border border-slate-800/80 mb-3">
                  {(() => {
                    let stylesToDisplay = OPTIONS.visualStyles;
                    if (styleSearch.trim()) {
                      const q = styleSearch.toLowerCase();
                      stylesToDisplay = OPTIONS.visualStyles.filter(s => s.toLowerCase().includes(q));
                    } else if (styleCategory !== "الكل" && STYLE_CATEGORIES[styleCategory]?.length > 0) {
                      stylesToDisplay = STYLE_CATEGORIES[styleCategory];
                    }

                    if (stylesToDisplay.length === 0) {
                      return <div className="col-span-2 text-center text-slate-400 py-4 text-xs">لا توجد نتائج مطابقة للبحث.</div>;
                    }

                    return stylesToDisplay.map((style) => {
                      const isSelected = formData.visualStyle === style;
                      const isFeatured = FEATURED_STYLES.includes(style);
                      return (
                        <button
                          key={style}
                          type="button"
                          onClick={() => handleInputChange('visualStyle', style)}
                          className={`p-3 text-right text-xs md:text-sm rounded-xl border transition-all duration-200 flex items-center justify-between gap-2 ${
                            isSelected
                              ? 'bg-yellow-500/20 border-yellow-400 text-yellow-200 ring-1 ring-yellow-400 shadow-[0_0_12px_rgba(234,179,8,0.25)] font-bold'
                              : 'bg-slate-800/90 border-slate-700 text-slate-200 hover:bg-slate-700 hover:border-slate-500'
                          }`}
                        >
                          <span className="truncate">{style}</span>
                          <div className="flex items-center gap-1 shrink-0">
                            {isFeatured && !isSelected && (
                              <span className="text-[10px] bg-yellow-400/10 text-yellow-300 border border-yellow-400/30 px-1.5 py-0.5 rounded">
                                مميز
                              </span>
                            )}
                            {isSelected && (
                              <CheckCircle2 className="w-4 h-4 text-yellow-400" />
                            )}
                          </div>
                        </button>
                      );
                    });
                  })()}
                </div>

                {/* Dropdown Fallback */}
                <div className="mt-2">
                  <span className="text-xs text-slate-400 mb-1 block">أو اختر من القائمة الشاملة:</span>
                  <select 
                    className="w-full p-2.5 bg-slate-800 border border-slate-600 rounded-xl text-white text-sm focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 outline-none"
                    value={formData.visualStyle}
                    onChange={(e) => handleInputChange('visualStyle', e.target.value)}
                  >
                    <option value="">اختر ستايل بصري...</option>
                    {OPTIONS.visualStyles.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
             </div>

             {/* Other visual properties in grid */}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-slate-800 pt-4">
               {/* Size */}
               <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">الحجم والطباعة</label>
                  <select 
                    className="w-full p-2.5 bg-slate-800 border border-slate-600 rounded-lg text-white text-sm focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 outline-none"
                    value={formData.size}
                    onChange={(e) => handleInputChange('size', e.target.value)}
                  >
                    <option value="">اختر الحجم...</option>
                    {OPTIONS.sizes.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
               </div>

               {/* Colors */}
               <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">الألوان</label>
                  <select 
                    className="w-full p-2.5 bg-slate-800 border border-slate-600 rounded-lg text-white text-sm focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 outline-none"
                    value={formData.colors}
                    onChange={(e) => handleInputChange('colors', e.target.value)}
                  >
                    <option value="">اختر الألوان...</option>
                    {OPTIONS.colors.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
               </div>

               {/* Lighting */}
               <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">الإضاءة</label>
                  <select 
                    className="w-full p-2.5 bg-slate-800 border border-slate-600 rounded-lg text-white text-sm focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 outline-none"
                    value={formData.lighting}
                    onChange={(e) => handleInputChange('lighting', e.target.value)}
                  >
                    <option value="">اختر الإضاءة...</option>
                    {OPTIONS.lighting.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
               </div>

                {/* Resolution */}
               <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">الدقة</label>
                  <select 
                    className="w-full p-2.5 bg-slate-800 border border-slate-600 rounded-lg text-white text-sm focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 outline-none"
                    value={formData.resolution}
                    onChange={(e) => handleInputChange('resolution', e.target.value)}
                  >
                    <option value="">اختر الدقة...</option>
                    {OPTIONS.resolutions.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
               </div>
             </div>

             {/* Extras */}
             <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">إضافات حرة</label>
                <textarea 
                  className="w-full p-3 bg-slate-800 border border-slate-600 rounded-xl text-white text-sm h-20 resize-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 outline-none"
                  placeholder="يمكن إضافة أي تعليمات، رموز، شخصيات، أو تفاصيل بصرية خاصة..."
                  value={formData.extras}
                  onChange={(e) => handleInputChange('extras', e.target.value)}
                />
             </div>
          </div>
        );

      case 9:
        return (
          <div className="space-y-6 animate-fade-in">
            {/* Enhanced Output Card */}
            <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 rounded-2xl p-6 md:p-8 border-2 border-yellow-400 shadow-[0_0_50px_rgba(234,179,8,0.25)] relative overflow-hidden group">
               {/* Decorative Background Elements */}
               <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400/10 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none"></div>
               <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -ml-32 -mb-32 pointer-events-none"></div>
               
               <h3 className="text-2xl font-bold text-yellow-400 mb-6 flex items-center gap-3 border-b border-yellow-400/30 pb-4">
                 <div className="p-2 bg-yellow-400/20 rounded-lg shadow-inner">
                    <Sparkles className="text-yellow-300 w-6 h-6" />
                 </div>
                 البرومبت النهائي
               </h3>
               
               <div className="bg-blue-950/80 backdrop-blur-sm p-6 rounded-xl text-yellow-50 leading-loose min-h-[120px] border border-blue-700/50 shadow-inner font-mono text-base mb-6 relative group-hover:border-yellow-400/50 transition-colors">
                 {finalString}
               </div>
               
               <div className="flex flex-wrap gap-3">
                 <button 
                   onClick={handleCopy}
                   className="flex items-center gap-2 px-6 py-3 bg-blue-700/50 hover:bg-blue-600 text-white rounded-xl transition-all border border-blue-500 hover:border-yellow-400/50 shadow-lg"
                 >
                   <Copy className="w-5 h-5" />
                   <span>نسخ النص</span>
                 </button>
                 
                 <button 
                   onClick={handleEnhanceWithGemini}
                   disabled={isEnhancing}
                   className="flex items-center gap-2 px-6 py-3 bg-purple-700 hover:bg-purple-600 text-white rounded-xl transition-all disabled:opacity-50 border border-purple-500 hover:shadow-[0_0_20px_rgba(168,85,247,0.4)]"
                 >
                   {isEnhancing ? (
                      <RefreshCcw className="w-5 h-5 animate-spin" />
                   ) : (
                      <Sparkles className="w-5 h-5" />
                   )}
                   {isEnhancing ? 'جاري التحسين...' : 'تحسين بالذكاء الاصطناعي'}
                 </button>

                 <button 
                   onClick={handleGenerateImage}
                   disabled={isGeneratingImage}
                   className="flex items-center gap-2 px-6 py-3 bg-pink-700 hover:bg-pink-600 text-white rounded-xl transition-all disabled:opacity-50 border border-pink-500 hover:shadow-[0_0_20px_rgba(236,72,153,0.4)]"
                 >
                    {isGeneratingImage ? (
                      <RefreshCcw className="w-5 h-5 animate-spin" />
                   ) : (
                      <ImageIcon className="w-5 h-5" />
                   )}
                   {isGeneratingImage ? 'جاري الرسم...' : 'توليد صورة (تجريبي)'}
                 </button>
               </div>
            </div>

            {/* Enhanced Prompt Result */}
            {enhancedPrompt && (
               <div className="bg-slate-800 rounded-xl p-6 border border-purple-500/30 shadow-lg mt-4 animate-slide-up">
                  <h3 className="text-lg font-bold text-purple-300 mb-2">النسخة المحسنة (للمولدات الأجنبية):</h3>
                  <div className="bg-slate-900 p-4 rounded-lg text-slate-300 text-sm font-mono border-l-4 border-purple-500" dir="ltr">
                    {enhancedPrompt}
                  </div>
                  <button 
                   onClick={() => {
                     navigator.clipboard.writeText(enhancedPrompt);
                     alert("تم نسخ النص المحسن!");
                   }}
                   className="mt-3 text-xs text-purple-400 hover:text-purple-300 flex items-center gap-1"
                 >
                   <Copy className="w-3 h-3" />
                   نسخ الإنجليزية
                 </button>
               </div>
            )}

            {/* Generated Image Result */}
            {generatedImage && (
              <div className="bg-slate-800 rounded-xl p-6 border border-pink-500/30 shadow-lg mt-4 animate-slide-up">
                 <h3 className="text-lg font-bold text-pink-300 mb-4">معاينة الصورة:</h3>
                 <div className="w-full rounded-lg overflow-hidden shadow-2xl">
                    <img src={generatedImage} alt="Generated by Gemini" className="w-full h-auto object-cover" />
                 </div>
                 <a 
                   href={generatedImage} 
                   download="jihane-visual-lab-image.png"
                   className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-sm"
                 >
                   تحميل الصورة
                 </a>
              </div>
            )}

            <div className="text-center pt-8">
               <button
                  onClick={() => {
                    setFormData(INITIAL_STATE);
                    setCurrentStep(0);
                    setEnhancedPrompt(null);
                    setGeneratedImage(null);
                  }}
                  className="text-slate-400 hover:text-yellow-400 transition-colors flex items-center gap-2 mx-auto font-medium"
               >
                 <RefreshCcw className="w-4 h-4" />
                 بدء مشروع جديد
               </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center py-10 px-4 max-w-2xl mx-auto">
      {/* Header */}
      <header className="text-center mb-8 w-full">
        <div className="inline-block p-4 rounded-full bg-blue-900/40 mb-4 ring-2 ring-yellow-500/30 shadow-[0_0_20px_rgba(234,179,8,0.2)]">
          <Sparkles className="w-10 h-10 text-yellow-400 fill-yellow-400/20" />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-yellow-400 drop-shadow-[0_0_15px_rgba(250,204,21,0.6)] mb-2 tracking-wide">
          {APP_CONFIG.project_name}
        </h1>
        <p className="text-slate-400 text-sm font-medium border-t border-slate-700/50 pt-3 inline-block px-10 mt-2">
          {APP_CONFIG.signature}
        </p>
      </header>

      {/* Main Card */}
      <div className="w-full bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl relative">
        
        <StepIndicator currentStep={currentStep} totalSteps={steps.length} />

        {/* Step Title */}
        <div className="flex items-center gap-3 mb-6">
           <div className="p-2 bg-blue-900 rounded-lg text-yellow-400 border border-blue-800 shadow-sm">
             {steps[currentStep].icon}
           </div>
           <h2 className="text-2xl font-bold text-white">
             {steps[currentStep].title}
           </h2>
        </div>

        {/* Content Area */}
        <div className="min-h-[300px]">
          {renderStepContent()}
        </div>

        {/* Navigation Actions */}
        {currentStep < steps.length - 1 && (
          <div className="flex justify-between mt-8 pt-6 border-t border-slate-800/50">
            <button
              onClick={handleBack}
              disabled={currentStep === 0}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
                currentStep === 0
                  ? 'opacity-0 cursor-default'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <ArrowRight className="w-5 h-5" />
              السابق
            </button>

            <button
              onClick={handleNext}
              disabled={
                  (currentStep === 0 && !formData.imageGroup) ||
                  (currentStep === 2 && !formData.content)
              }
              className="flex items-center gap-2 px-8 py-3 bg-yellow-500 hover:bg-yellow-400 text-blue-950 rounded-xl font-bold shadow-[0_0_20px_rgba(234,179,8,0.4)] disabled:opacity-50 disabled:cursor-not-allowed transition-all transform active:scale-95 disabled:shadow-none"
            >
              التالي
              <ArrowLeft className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
      
      <footer className="mt-10 text-slate-600 text-sm">
        © 2024 Jihane Visual Lab. All rights reserved.
      </footer>
    </div>
  );
};

export default App;