import { GoogleGenAI } from "@google/genai";

const getClient = () => {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    if (!apiKey) {
        throw new Error("API Key not found");
    }
    return new GoogleGenAI({ apiKey });
};

export const enhancePrompt = async (basePrompt: string): Promise<string> => {
    try {
        const ai = getClient();
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: `
            Act as an expert educational prompt engineer for AI image generators (like Midjourney v6, DALL-E 3, or Imagen 3).
            I will provide you with a structured prompt description in Arabic.
            Your task is to rewrite this prompt into a highly detailed, professional English prompt optimized for AI image generation.
            
            Original Input: "${basePrompt}"

            Special Style Guidance:
            - If "Pop-Up Book" or "كتاب ثلاثي الأبعاد": Describe folded paper craft, pop-up 3D book pages, shadows, tactile paper textures.
            - If "Paper Cut" or "قص الورق": Describe multi-layered papercut art, shadowbox depth, clean vector paper edges.
            - If "Scientific Art" or "فن علمي": Describe precise scientific illustration, crisp anatomical/technical labels, educational diagram clarity.
            - If "Scientific 3D" or "رسم علمي ثلاثي الأبعاد": Describe high-precision 3D scientific model, volumetric lighting, clean studio render.
            - If "Medical Anatomy CGI" or "تشريح طبي": Describe professional medical CGI animation, translucent organ textures, cross-section detail, clinical lighting.
            - If "Miniature / Diorama" or "مصغر": Describe tilt-shift lens perspective, detailed miniature scale model, diorama box depth.
            - If "Comic Book Style" or "قصص مصورة": Describe bold ink outlines, halftone dot textures, dynamic comic panel composition.
            - If "الصلصال" or "Claymation": Describe stop-motion clay style, clay finger textures, plasticine sculptures, warm studio lighting.
            - If "Cyberpunk" or "سايبربانك": Describe neon glow, futuristic technology interface, dark atmospheric background with neon accents.
            - If "Storybook Style" or "قصص الأطفال": Describe whimsical children's book illustration, watercolor/gouache textures, charming gentle aesthetic.
            - If "Isometric" or "أيزومتري": Describe 3D isometric perspective view, clean grid alignment, orthographic projection.
            - If "Digital Art" or "رسم رقمي": Describe vibrant digital art painting, smooth gradient shading, crisp modern digital illustration.

            Requirements:
            1. Keep the core educational intent crystal clear.
            2. Describe visual subject, composition, camera angle, lighting, colors, and art style in detail.
            3. Ensure any requested educational text or labels are clearly instructed.
            4. Output ONLY the finalized English prompt, no introduction or extra commentary.
            `,
        });
        return response.text || "Could not generate enhancement.";
    } catch (error) {
        console.error("Gemini Error:", error);
        return "حدث خطأ أثناء الاتصال بالذكاء الاصطناعي. يرجى التحقق من المفتاح أو المحاولة لاحقاً.";
    }
};

export const generateImagePreview = async (prompt: string): Promise<string | null> => {
   try {
        const ai = getClient();
        // Using gemini-2.5-flash-image for generation as per guidelines for general tasks
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
              parts: [{ text: prompt }]
            },
        });
        
        for (const part of response.candidates?.[0]?.content?.parts || []) {
            if (part.inlineData) {
                return `data:image/png;base64,${part.inlineData.data}`;
            }
        }
        return null;
   } catch (error) {
       console.error("Gemini Image Gen Error:", error);
       return null;
   }
}
