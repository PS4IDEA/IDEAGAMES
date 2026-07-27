import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// In-memory data store with initial seeds
const games = [
  {
    id: 'G-48291',
    title: { en: 'Cyber Neon 2088', ar: 'سايبر نيون ٢٠٨٨' },
    platform: 'PS5',
    releaseDate: '2088-10-24',
    genre: 'Action RPG',
    developer: 'NeonForge Studios',
    rating: 4.9,
    price: 69.99,
    status: 'LIVE',
    isNew: true,
    isTop: true,
    coverImage: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800',
    screenshots: [
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1614017414570-17d728113bb5?auto=format&fit=crop&q=80&w=800'
    ],
    description: {
      en: 'Dive into the sprawling metropolis of Neo-Kyoto in 2088. As a rogue synthetic operative, navigate a high-stakes corporate war where your choices alter the city\'s fate.',
      ar: 'غُص في مدينة نيو-كيوتو المترامية الأطراف في عام 2088. كعميل اصطناعي مارق، تنقل في حرب شركات عالية المخاطر.'
    },
    trailerUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    gameplayUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    downloadUrl: 'https://drive.google.com',
    downloadLinks: [
      { label: 'Google Drive', url: 'https://drive.google.com' },
      { label: 'MediaFire', url: 'https://mediafire.com' }
    ]
  },
  {
    id: 'G-11029',
    title: { en: 'Pro Evolution 2024 Patch', ar: 'باتش برو إيفولوشن ٢٠٢٤' },
    platform: 'PES',
    releaseDate: '2023-09-01',
    genre: 'Sports',
    developer: 'IDEAGAMES Lab',
    rating: 4.8,
    price: 29.99,
    status: 'LIVE',
    isNew: true,
    isTop: true,
    coverImage: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=800',
    screenshots: ['https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=800'],
    description: {
      en: 'The ultimate soccer simulation overhaul with authentic Arab commentary and 2024 kits.',
      ar: 'التحديث الأحدث لتعصيب كرة القدم مع التعليق العربي الحماسي الأصلي وأطقم ٢٠٢٤.'
    },
    trailerUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    gameplayUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
  },
  {
    id: 'G-33104',
    title: { en: 'Velocity X', ar: 'فيلوسيتي إكس' },
    platform: 'PS5',
    releaseDate: '2023-12-05',
    genre: 'Racing',
    developer: 'Apex Speedworks',
    rating: 4.6,
    price: 49.99,
    status: 'LIVE',
    isNew: false,
    isTop: true,
    coverImage: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=80&w=800',
    screenshots: [],
    description: {
      en: 'High-octane anti-gravity racing on holographic tracks.',
      ar: 'سباق عالي السرعة ضد الجاذبية على مسارات هولوغرافية.'
    },
    trailerUrl: '',
    gameplayUrl: ''
  },
  {
    id: 'G-88210',
    title: { en: 'Ghost Protocol: Nightfall', ar: 'بروتوكول الشبح: السقوط' },
    platform: 'PS4',
    releaseDate: '2023-08-15',
    genre: 'Tactical Shooter',
    developer: 'Vanguard Interactive',
    rating: 4.5,
    price: 59.99,
    status: 'LIVE',
    isNew: false,
    isTop: true,
    coverImage: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&q=80&w=800',
    screenshots: [],
    description: {
      en: 'Infiltrate heavily guarded compounds in heavy rain.',
      ar: 'تسلل إلى المجمعات حراسة مشددة تحت الأمطار الغزيرة.'
    },
    trailerUrl: '',
    gameplayUrl: ''
  },
  {
    id: 'G-77112',
    title: { en: 'Titan Fallout', ar: 'سقوط التايتان' },
    platform: 'PS5',
    releaseDate: '2024-01-10',
    genre: 'Sci-Fi Action',
    developer: 'Hyperion Interactive',
    rating: 4.9,
    price: 54.99,
    status: 'LIVE',
    isNew: true,
    isTop: true,
    coverImage: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=800',
    screenshots: [],
    description: {
      en: 'Mech combat re-imagined with real-time terrain destruction.',
      ar: 'إعادة إحياء قتال الآلات مع تدمير التضاريس.'
    },
    trailerUrl: '',
    gameplayUrl: ''
  },
  {
    id: 'G-65432',
    title: { en: 'Shadows of Aethelgard', ar: 'ظلال أثيلجارد' },
    platform: 'PS4',
    releaseDate: '2023-11-12',
    genre: 'Dark Fantasy',
    developer: 'Obsidian Myth Games',
    rating: 4.7,
    price: 39.99,
    originalPrice: 59.99,
    status: 'LIVE',
    isNew: false,
    isTop: true,
    coverImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800',
    screenshots: [],
    description: {
      en: 'Journey through ruined gothic citadels and desolate landscapes.',
      ar: 'رحلة عبر القلاع القوطية المدمرة والمناظر الطبيعية المهجورة.'
    },
    trailerUrl: '',
    gameplayUrl: ''
  },
  {
    id: 'G-54321',
    title: { en: 'eFootball Arab Champions 2025', ar: 'إي فوتبول أبطال العرب ٢٠٢٥' },
    platform: 'PES',
    releaseDate: '2024-02-01',
    genre: 'Sports',
    developer: 'IDEAGAMES Lab',
    rating: 4.9,
    price: 34.99,
    status: 'LIVE',
    isNew: true,
    isTop: true,
    coverImage: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=800',
    screenshots: [],
    description: {
      en: 'Special tournament patch featuring full Arab leagues and commentary.',
      ar: 'باتش البطولة الخاصة يضم الدوريات العربية كاملة والتعليق.'
    },
    trailerUrl: '',
    gameplayUrl: ''
  },
  {
    id: 'G-43210',
    title: { en: 'Chronicles of Eldoria', ar: 'سجلات إلدوريا' },
    platform: 'PS5',
    releaseDate: '2024-03-15',
    genre: 'Adventure',
    developer: 'Aetheria Studios',
    rating: 4.8,
    price: 59.99,
    status: 'LIVE',
    isNew: true,
    isTop: true,
    coverImage: 'https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?auto=format&fit=crop&q=80&w=800',
    screenshots: [],
    description: {
      en: 'An epic open-world fantasy adventure. Master elemental magic.',
      ar: 'مغامرة خيالية حماسية في عالم مفتوح.'
    },
    trailerUrl: '',
    gameplayUrl: ''
  }
];

const youtubeVideos = [
  {
    id: 'yt-1',
    title: 'Pro PES Patch Guide & Installation | دليل تثبيت باتش بيس الشامل',
    thumbnailUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800',
    youtubeUrl: 'https://youtube.com/watch?v=dQw4w9WgXcQ',
    views: '120K',
    duration: '14:20'
  },
  {
    id: 'yt-2',
    title: 'Top 10 PS5 Hidden Gems 2024 | أفضل ١٠ ألعاب مخفية للـ PS5',
    thumbnailUrl: 'https://images.unsplash.com/photo-1614017414570-17d728113bb5?auto=format&fit=crop&q=80&w=800',
    youtubeUrl: 'https://youtube.com/watch?v=dQw4w9WgXcQ',
    views: '245K',
    duration: '18:45'
  }
];

const apps = [
  {
    id: 'app-1',
    name: 'GameBoost Pro',
    version: 'V 3.0',
    icon: 'speed',
    description: {
      en: 'System optimization tool that reallocates resources for maximum frame rates.',
      ar: 'أداة تحسين النظام التي تعيد تخصيص الموارد لتحقيق أقصى معدلات الإطارات.'
    },
    downloadUrl: '#',
    accentColor: '#00eefc'
  },
  {
    id: 'app-2',
    name: 'StatTracker',
    version: 'V 1.8',
    icon: 'analytics',
    description: {
      en: 'In-depth analytics for competitive matches. Syncs automatically with your console profile.',
      ar: 'تحليلات متعمقة للمباريات التنافسية. يتزامن تلقائيًا مع ملف تعريف وحدة التحكم الخاصة بك.'
    },
    downloadUrl: '#',
    accentColor: '#d2bbff'
  }
];

async function startServer() {
  const app = express();
  const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

  app.use(express.json());

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // --- GEMINI API ---
  app.post('/api/generate-description', async (req, res) => {
    try {
      const { title, genre } = req.body;
      if (!title) {
        return res.status(400).json({ error: 'Title is required' });
      }

      const prompt = `Write a comprehensive, engaging, and detailed description for a video game titled "${title}"${genre ? ` in the "${genre}" genre` : ''}. 
The description should be approximately 500 words long, providing deep insights into the gameplay, story, features, and overall experience, suitable for a detailed storefront page.
Provide the response as a JSON object with two keys: "en" for the English description (approx 500 words) and "ar" for the Arabic translation (approx 500 words).`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              en: { type: Type.STRING, description: 'English description' },
              ar: { type: Type.STRING, description: 'Arabic description' }
            },
            required: ['en', 'ar']
          }
        }
      });

      const text = response.text;
      if (!text) throw new Error('No response from Gemini');
      
      const json = JSON.parse(text);
      res.json(json);
    } catch (error: any) {
      console.error('Gemini API Error:', error);
      res.status(500).json({ error: 'Failed to generate description' });
    }
  });

  // --- GAMES API ---
  app.get('/api/games', (req, res) => {
    res.json(games);
  });

  app.get('/api/games/:id', (req, res) => {
    const game = games.find(g => g.id === req.params.id);
    if (!game) return res.status(404).json({ error: 'Game not found' });
    res.json(game);
  });

  app.post('/api/games', (req, res) => {
    const newGame = req.body;
    if (!newGame.id) {
      newGame.id = `G-${Math.floor(10000 + Math.random() * 90000)}`;
    }
    games.unshift(newGame);
    res.status(201).json(newGame);
  });

  app.put('/api/games/:id', (req, res) => {
    const index = games.findIndex(g => g.id === req.params.id);
    if (index === -1) return res.status(404).json({ error: 'Game not found' });
    games[index] = { ...games[index], ...req.body, id: req.params.id };
    res.json(games[index]);
  });

  app.delete('/api/games/:id', (req, res) => {
    const index = games.findIndex(g => g.id === req.params.id);
    if (index === -1) return res.status(404).json({ error: 'Game not found' });
    const deleted = games.splice(index, 1);
    res.json({ success: true, deleted: deleted[0] });
  });

  // --- YOUTUBE API ---
  app.get('/api/youtube', (req, res) => {
    res.json(youtubeVideos);
  });

  app.post('/api/youtube', (req, res) => {
    const newVid = { id: `yt-${Date.now()}`, ...req.body };
    youtubeVideos.unshift(newVid);
    res.status(201).json(newVid);
  });

  app.delete('/api/youtube/:id', (req, res) => {
    const idx = youtubeVideos.findIndex(v => v.id === req.params.id);
    if (idx !== -1) youtubeVideos.splice(idx, 1);
    res.json({ success: true });
  });

  // --- APPS PORTFOLIO API ---
  app.get('/api/apps', (req, res) => {
    res.json(apps);
  });

  app.post('/api/apps', (req, res) => {
    const newApp = { id: `app-${Date.now()}`, ...req.body };
    apps.push(newApp);
    res.status(201).json(newApp);
  });

  app.delete('/api/apps/:id', (req, res) => {
    const idx = apps.findIndex(a => a.id === req.params.id);
    if (idx !== -1) apps.splice(idx, 1);
    res.json({ success: true });
  });

  // Serve Vite or Static files
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`IDEAGAMES Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
