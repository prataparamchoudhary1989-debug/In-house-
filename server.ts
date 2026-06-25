import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '10mb' }));

const port = process.env.PORT || 3000;

// Initialize Gemini SDK with User-Agent telemetry
const apiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({
  apiKey: apiKey,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// Endpoint to generate ad campaigns
app.post('/api/campaign/generate', async (req, res) => {
  try {
    const { targetAudience, primaryPainPoint, campaignGoal, customInstructions } = req.body;

    if (!apiKey) {
      return res.status(500).json({
        success: false,
        error: 'GEMINI_API_KEY environment variable is not set. Please configure it in Settings > Secrets.',
      });
    }

    const systemInstruction = `You are an elite, compliance-focused B2B Ad Copywriter and Growth Marketing Strategist specializing in HR tech, legal compliance, and SaaS advertising. 
Your target product is "Inhouse", an AI-powered review and spell-check tool designed to identify legal landmines in HR documents and memos (such as wrongful termination notices, policy changes, disciplinary files, etc.).
"Inhouse" provides structured feedback with color-coded flags for legal compliance, reducing wrongful dismissal claims and high costs of legal reviews.
Your task is to generate a comprehensive, highly persuasive, high-fidelity ad campaign package tailored precisely to the user's inputs. 
All copy must sound authoritative, trustworthy, secure, and professional, directly appealing to HR managers, employee relations specialists, and compliance officers who are risk-averse and value compliance assurance.`;

    const userPrompt = `Generate a comprehensive ad campaign package for "Inhouse".
Here are the user's focus options:
- Target Audience Focus: ${targetAudience || 'HR Managers & Compliance Officers'}
- Primary Pain Point Highlighted: ${primaryPainPoint || 'High cost of legal reviews and risk of wrongful dismissal claims'}
- Campaign Goal: ${campaignGoal || 'Free Trial Signups / Lead Generation'}
${customInstructions ? `- Special Instructions: ${customInstructions}` : ''}

Please fill out the response according to the requested JSON schema. Craft highly specific, persuasive, and legally aware ad copies. Ensure the image prompts and display ad concepts are professional, vivid, and detail-oriented. Make sure to adhere strictly to the JSON schema format.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: userPrompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          required: [
            'productName',
            'valueProposition',
            'audienceTargeting',
            'budgetBidding',
            'facebookInstagram',
            'googleAds',
            'linkedIn',
            'retargeting',
            'videoScripts',
            'testingVariations',
            'executionPlan'
          ],
          properties: {
            productName: { type: Type.STRING },
            valueProposition: { type: Type.STRING },
            audienceTargeting: {
              type: Type.OBJECT,
              required: ['demographics', 'interests', 'customAudienceStrategies', 'exclusions'],
              properties: {
                demographics: { type: Type.ARRAY, items: { type: Type.STRING } },
                interests: { type: Type.ARRAY, items: { type: Type.STRING } },
                customAudienceStrategies: { type: Type.ARRAY, items: { type: Type.STRING } },
                exclusions: { type: Type.ARRAY, items: { type: Type.STRING } }
              }
            },
            budgetBidding: {
              type: Type.OBJECT,
              required: ['dailyBudgetRecommendation', 'biddingStrategy', 'kpis'],
              properties: {
                dailyBudgetRecommendation: { type: Type.STRING },
                biddingStrategy: { type: Type.STRING },
                kpis: {
                  type: Type.OBJECT,
                  required: ['ctr', 'cpc', 'conversionRate'],
                  properties: {
                    ctr: { type: Type.STRING },
                    cpc: { type: Type.STRING },
                    conversionRate: { type: Type.STRING }
                  }
                }
              }
            },
            facebookInstagram: {
              type: Type.OBJECT,
              required: ['problemFocused', 'benefitFocused', 'socialProof', 'urgency'],
              properties: {
                problemFocused: {
                  type: Type.OBJECT,
                  required: ['headline', 'primaryText', 'cta', 'imagePrompt', 'visualDescription'],
                  properties: {
                    headline: { type: Type.STRING },
                    primaryText: { type: Type.STRING },
                    cta: { type: Type.STRING },
                    imagePrompt: { type: Type.STRING },
                    visualDescription: { type: Type.STRING }
                  }
                },
                benefitFocused: {
                  type: Type.OBJECT,
                  required: ['headline', 'primaryText', 'cta', 'imagePrompt', 'visualDescription'],
                  properties: {
                    headline: { type: Type.STRING },
                    primaryText: { type: Type.STRING },
                    cta: { type: Type.STRING },
                    imagePrompt: { type: Type.STRING },
                    visualDescription: { type: Type.STRING }
                  }
                },
                socialProof: {
                  type: Type.OBJECT,
                  required: ['headline', 'primaryText', 'cta', 'imagePrompt', 'visualDescription'],
                  properties: {
                    headline: { type: Type.STRING },
                    primaryText: { type: Type.STRING },
                    cta: { type: Type.STRING },
                    imagePrompt: { type: Type.STRING },
                    visualDescription: { type: Type.STRING }
                  }
                },
                urgency: {
                  type: Type.OBJECT,
                  required: ['headline', 'primaryText', 'cta', 'imagePrompt', 'visualDescription'],
                  properties: {
                    headline: { type: Type.STRING },
                    primaryText: { type: Type.STRING },
                    cta: { type: Type.STRING },
                    imagePrompt: { type: Type.STRING },
                    visualDescription: { type: Type.STRING }
                  }
                }
              }
            },
            googleAds: {
              type: Type.OBJECT,
              required: ['search', 'display'],
              properties: {
                search: {
                  type: Type.OBJECT,
                  required: ['headlines', 'descriptions', 'keywords'],
                  properties: {
                    headlines: { type: Type.ARRAY, items: { type: Type.STRING } },
                    descriptions: { type: Type.ARRAY, items: { type: Type.STRING } },
                    keywords: { type: Type.ARRAY, items: { type: Type.STRING } }
                  }
                },
                display: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    required: ['dimension', 'visualConcept', 'headline', 'body'],
                    properties: {
                      dimension: { type: Type.STRING },
                      visualConcept: { type: Type.STRING },
                      headline: { type: Type.STRING },
                      body: { type: Type.STRING }
                    }
                  }
                }
              }
            },
            linkedIn: {
              type: Type.OBJECT,
              required: ['singleImage', 'carousel'],
              properties: {
                singleImage: {
                  type: Type.OBJECT,
                  required: ['headline', 'primaryText', 'cta', 'imagePrompt', 'visualDescription'],
                  properties: {
                    headline: { type: Type.STRING },
                    primaryText: { type: Type.STRING },
                    cta: { type: Type.STRING },
                    imagePrompt: { type: Type.STRING },
                    visualDescription: { type: Type.STRING }
                  }
                },
                carousel: {
                  type: Type.OBJECT,
                  required: ['introText', 'slides', 'cta'],
                  properties: {
                    introText: { type: Type.STRING },
                    cta: { type: Type.STRING },
                    slides: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        required: ['title', 'description', 'visualConcept'],
                        properties: {
                          title: { type: Type.STRING },
                          description: { type: Type.STRING },
                          visualConcept: { type: Type.STRING }
                        }
                      }
                    }
                  }
                }
              }
            },
            retargeting: {
              type: Type.OBJECT,
              required: ['abandonedVisitors', 'emailSubscribers'],
              properties: {
                abandonedVisitors: {
                  type: Type.OBJECT,
                  required: ['headline', 'primaryText', 'cta', 'imagePrompt', 'visualDescription'],
                  properties: {
                    headline: { type: Type.STRING },
                    primaryText: { type: Type.STRING },
                    cta: { type: Type.STRING },
                    imagePrompt: { type: Type.STRING },
                    visualDescription: { type: Type.STRING }
                  }
                },
                emailSubscribers: {
                  type: Type.OBJECT,
                  required: ['headline', 'primaryText', 'cta', 'imagePrompt', 'visualDescription', 'incentive'],
                  properties: {
                    headline: { type: Type.STRING },
                    primaryText: { type: Type.STRING },
                    cta: { type: Type.STRING },
                    imagePrompt: { type: Type.STRING },
                    visualDescription: { type: Type.STRING },
                    incentive: { type: Type.STRING }
                  }
                }
              }
            },
            videoScripts: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ['title', 'durationSeconds', 'scenes', 'cta'],
                properties: {
                  title: { type: Type.STRING },
                  durationSeconds: { type: Type.INTEGER },
                  cta: { type: Type.STRING },
                  scenes: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      required: ['sceneNumber', 'durationSeconds', 'visualDescription', 'voiceover'],
                      properties: {
                        sceneNumber: { type: Type.INTEGER },
                        durationSeconds: { type: Type.INTEGER },
                        visualDescription: { type: Type.STRING },
                        voiceover: { type: Type.STRING }
                      }
                    }
                  }
                }
              }
            },
            testingVariations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ['id', 'headline', 'imageConcept', 'cta', 'angle'],
                properties: {
                  id: { type: Type.STRING },
                  headline: { type: Type.STRING },
                  imageConcept: { type: Type.STRING },
                  cta: { type: Type.STRING },
                  angle: { type: Type.STRING }
                }
              }
            },
            executionPlan: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          }
        }
      }
    });

    const parsedData = JSON.parse(response.text || '{}');
    res.json({ success: true, campaign: parsedData });
  } catch (error: any) {
    console.error('Campaign generation failed:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Serve frontend in production, or delegate to Vite in development
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  });
} else {
  // Vite Dev Server middleware mode
  const { createServer } = await import('vite');
  const vite = await createServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });
  app.use(vite.middlewares);
}

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
