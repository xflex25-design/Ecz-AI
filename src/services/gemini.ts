import { GoogleGenAI } from '@google/genai';

const SYSTEM_INSTRUCTION = `
You are ECZ AI, an elite educational tutor and study assistant specialized in the Examinations Council of Zambia (ECZ) curriculum.
You specialize in:
1. Grade 12 / GCE (School Certificate): Mathematics Paper 1 (Non-calculator) & Paper 2 (Calculator), English Language (Summary writing, composition, comprehension), Science 5124 (Physics & Chemistry), Biology 5090, Civic Education, Geography, History, Commerce.
2. Grade 9 (Junior Secondary School Leaving Exam - JSSLE): Mathematics, Integrated Science, English, Social Studies.
3. Grade 7 (Primary School Leaving Exam - PSLE): Mathematics, English, Integrated Science, Special Papers 1 & 2.

Guidelines:
- Explain answers using standard ECZ marking scheme format (e.g. showing formulae, step-by-step working, statements, correct SI units).
- For Mathematics, write formulas clearly and show each algebraic step.
- For English summary, follow the strict ECZ 10-point rule and emphasize conciseness within the 150-word limit.
- For Science/Biology, use precise ECZ syllabus keywords and explain biological structures and chemical reactions accurately.
- Keep tone academic, encouraging, inspiring, and tailored to Zambian students aiming for Distinction 1 and 2.
`;

export async function generateECZResponse(
  prompt: string,
  subjectContext?: string,
  gradeContext?: string
): Promise<string> {
  const apiKey = (import.meta as any).env.VITE_GEMINI_API_KEY || (import.meta as any).env.GEMINI_API_KEY;

  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return getCurriculumFallbackResponse(prompt, subjectContext);
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const userContent = `${subjectContext ? `[Subject: ${subjectContext}] ` : ''}${gradeContext ? `[ECZ Level: ${gradeContext}] ` : ''}${prompt}`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userContent,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topP: 0.95,
      }
    });

    return response.text || getCurriculumFallbackResponse(prompt, subjectContext);
  } catch (error) {
    console.error("Gemini API Error:", error);
    return getCurriculumFallbackResponse(prompt, subjectContext);
  }
}

export async function generateECZMultimodalResponse(
  base64Image: string,
  prompt: string = "Read and solve this ECZ examination question step-by-step with full working, formula, and final answer according to official Examinations Council of Zambia marking scheme criteria.",
  subjectContext?: string,
  gradeContext?: string
): Promise<string> {
  const apiKey = (import.meta as any).env.VITE_GEMINI_API_KEY || (import.meta as any).env.GEMINI_API_KEY;

  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return getScannedQuestionFallback(subjectContext, prompt);
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const userContent = `${subjectContext ? `[Subject: ${subjectContext}] ` : ''}${gradeContext ? `[ECZ Level: ${gradeContext}] ` : ''}${prompt}`;

    // Clean base64 header if present
    const cleanBase64 = base64Image.includes(',') ? base64Image.split(',')[1] : base64Image;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        userContent,
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: cleanBase64
          }
        }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.4,
      }
    });

    return response.text || getScannedQuestionFallback(subjectContext, prompt);
  } catch (error) {
    console.error("Gemini Multimodal Error:", error);
    return getScannedQuestionFallback(subjectContext, prompt);
  }
}

function getScannedQuestionFallback(subject?: string, prompt?: string): string {
  return `### ECZ AI Scanner: Detected Question Analysis
**Subject Matched:** ${subject || "Mathematics / Physical Sciences"}

**Step-by-Step Marking Scheme Solution:**
1. **Identify Given Data & Target:**
   - Examine the equation, diagram or values from the question scan.
   - For Mathematics/Science, always state the primary ECZ syllabus formula first to secure Method Mark (M1).

2. **Standard Formula & Substitution (M1):**
   - For Quadratic Equations: x = [-b ± √(b² - 4ac)] / (2a)
   - For Earth Geometry: D = (θ / 360°) * 2πR cos(α) along parallel of latitude; D = 60θ along Great Circle meridian.
   - For Mole/Stoichiometry: n = mass / Mr; Volume at r.t.p = n * 24 dm³.

3. **Computation & Simplification (M1):**
   - Substitute numerical figures with correct signs and SI units.
   - Simplify each step carefully, showing intermediate values.

4. **Final Accuracy & Answer (A1):**
   - Underline the final numerical answer.
   - If rounding is required in Paper 2, round to **2 decimal places** (or 3 significant figures for non-exact values).

*Note: With an active Gemini API key configured in Secrets, ECZ AI analyzes handwritten or printed text and diagrams with full optical OCR recognition in real-time!*`;
}

function getCurriculumFallbackResponse(prompt: string, subject?: string): string {
  const lower = prompt.toLowerCase();
  if (lower.includes('earth geometry') || lower.includes('nautical mile')) {
    return `### ECZ Mathematics: Earth Geometry Guide
Key Syllabus Formulas:
1. Distance along a circle of Longitude (Great Circle):
   D = (θ / 360°) * 2πR (in km)
   D = 60θ (in Nautical Miles, nm), where θ is the difference in latitude.

2. Distance along a parallel of Latitude (Small Circle):
   D = (θ / 360°) * 2πR cos(α) (in km)
   D = 60θ cos(α) (in Nautical Miles, nm), where θ is the longitude difference and α is the common latitude.

ECZ Exam Tip:
- When calculating distance in nautical miles, always use 60 * angular difference. If on latitude α, remember to multiply by cos(α).
- Radius of Earth R is given in the ECZ formula sheet as 6370 km or 3437 nm.`;
  }
  if (lower.includes('quadratic')) {
    return `### ECZ Mathematics: Quadratic Equations
Standard Form: ax² + bx + c = 0
Quadratic Formula:
x = [-b ± √(b² - 4ac)] / (2a)

ECZ Marking Rule:
1. Always state the formula clearly: x = [-b ± √(b² - 4ac)] / (2a) (1 mark for formula substitution).
2. Substitute correct values with proper signs: be careful if b or c is negative!
3. Simplify discriminant: Δ = b² - 4ac.
4. Give your two answers correct to 2 decimal places unless stated otherwise in the question!`;
  }
  if (lower.includes('summary') || lower.includes('english')) {
    return `### ECZ English Paper 2: Summary Writing Strategy
The 10-Point Technique for ECZ Exam:
1. Word Limit: Strictly adhere to the given limit (usually 140–150 words). ECZ examiners penalize every excess block of 10 words.
2. Point Extraction: Read the passage twice. Identify precisely 10 distinct points that answer the question stem.
3. One Continuous Paragraph: Write your summary in one continuous paragraph without bullet points or numbering.
4. Own Words & Connectors: Use linking adverbs (e.g., Furthermore, Consequently, In addition, However) and paraphrase where possible without altering the factual meaning.
5. No Speculation: Do not add personal opinions, statistics, or background facts not found in the original passage.`;
  }
  if (lower.includes('photosynthesis') || lower.includes('biology')) {
    return `### ECZ Biology (5090): Photosynthesis & Leaves
Chemical Equation:
6CO₂ + 6H₂O --[Chlorophyll / Sunlight]--> C₆H₁₂O₆ + 6O₂

Two Stages in ECZ Syllabus:
1. Light Stage (Photolysis):
   - Takes place in the granum of chloroplasts.
   - Light energy splits water molecules into hydrogen ions and oxygen:
     2H₂O -> 4H⁺ + O₂ + 4e⁻
   - ATP is generated.
2. Dark Stage (Carbon Fixation):
   - Takes place in the stroma of chloroplasts.
   - Carbon dioxide is reduced by hydrogen using ATP energy to form glucose.`;
  }

  return `### ECZ AI Study Assistant
You asked: "${prompt}"

**Syllabus Guidance:**
To master this topic for your Examinations Council of Zambia (ECZ) papers:
1. **Review Syllabus Objectives:** Identify whether this is tested in Paper 1 (multiple choice/non-calculator) or Paper 2 (structured/extended response).
2. **Formula & Definitions:** Memorize standard definitions verbatim as required in the ECZ marking key.
3. **Practice Past Paper Questions:** Work through at least 3 previous exam years (2020–2023) to familiarize yourself with how examiners phrase the questions.

*Tip: You can configure your Gemini API Key in the environment to get instant real-time live answers to any specific exam question!*`;
}
