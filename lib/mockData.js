// AtlasDZ AI - Mock Data
// All platform data lives here — no backend required

export const platformStats = [
  { label: 'نماذج مدربة', labelFr: 'Modèles entraînés', value: '47', suffix: '+' },
  { label: 'مستخدم نشط', labelFr: 'Utilisateurs actifs', value: '12,400', suffix: '' },
  { label: 'طلب يومي', labelFr: 'Requêtes/jour', value: '2.8M', suffix: '' },
  { label: 'دقة النموذج', labelFr: 'Précision', value: '94.7', suffix: '%' },
];

export const features = [
  {
    icon: '🧠',
    title: 'Atlas-LLM',
    titleFr: 'Modèle de Langage',
    desc: 'نموذج لغوي ضخم مدرب على البيانات الجزائرية — العربية، الفرنسية، والدارجة',
    descFr: 'LLM souverain entraîné sur des données algériennes trilingues',
    color: 'gold',
  },
  {
    icon: '📄',
    title: 'تحليل الوثائق',
    titleFr: 'Analyse Documentaire',
    desc: 'استخراج المعلومات من الوثائق القانونية والإدارية بدقة عالية',
    descFr: 'Extraction intelligente depuis documents juridiques et administratifs',
    color: 'teal',
  },
  {
    icon: '🔒',
    title: 'السيادة الرقمية',
    titleFr: 'Souveraineté Numérique',
    desc: 'بنية تحتية محلية بالكامل — بياناتك تبقى داخل الجزائر',
    descFr: 'Infrastructure 100% locale — vos données restent en Algérie',
    color: 'gold',
  },
  {
    icon: '⚡',
    title: 'واجهات برمجية',
    titleFr: 'APIs Enterprise',
    desc: 'واجهات برمجية سريعة وموثوقة لدمج الذكاء الاصطناعي في أنظمتك',
    descFr: 'APIs rapides et fiables pour intégrer l\'IA dans vos systèmes',
    color: 'teal',
  },
  {
    icon: '🗣️',
    title: 'معالجة اللغة',
    titleFr: 'NLP Multilingue',
    desc: 'فهم عميق للعربية الجزائرية، الدارجة، والفرنسية المحلية',
    descFr: 'Compréhension profonde du dialecte algérien et français local',
    color: 'gold',
  },
  {
    icon: '📊',
    title: 'لوحة التحكم',
    titleFr: 'Tableau de Bord',
    desc: 'رصد كامل للأداء، استهلاك الموارد، وسجلات النشاط في الوقت الفعلي',
    descFr: 'Monitoring complet des performances et ressources en temps réel',
    color: 'teal',
  },
];

export const chatModels = [
  { id: 'atlas-ultra', name: 'Atlas Ultra 2.0', desc: 'أقوى نموذج — مثالي للمهام المعقدة', badge: 'الأحدث' },
  { id: 'atlas-pro', name: 'Atlas Pro 1.5', desc: 'توازن مثالي بين السرعة والدقة', badge: 'موصى به' },
  { id: 'atlas-fast', name: 'Atlas Fast', desc: 'الأسرع — للتطبيقات التفاعلية', badge: null },
  { id: 'atlas-legal', name: 'Atlas Legal', desc: 'متخصص في النصوص القانونية الجزائرية', badge: 'متخصص' },
];

export const mockChatMessages = [
  {
    role: 'user',
    content: 'ما هو الذكاء الاصطناعي السيادي؟',
    lang: 'ar',
  },
  {
    role: 'assistant',
    content: 'الذكاء الاصطناعي السيادي هو منظومة تقنية وطنية مستقلة تُطوَّر وتُدار داخل حدود الدولة، بعيداً عن الاعتماد على المنصات الأجنبية. في AtlasDZ، نؤمن بأن الجزائر تستحق بنية تحتية للذكاء الاصطناعي تعكس هويتها، لغتها، وقيمها السيادية.',
    lang: 'ar',
  },
  {
    role: 'user',
    content: 'Explique-moi comment fonctionne Atlas-LLM',
    lang: 'fr',
  },
  {
    role: 'assistant',
    content: 'Atlas-LLM est un grand modèle de langage entraîné spécifiquement sur des corpus algériens — textes juridiques, administratifs, littéraires et conversationnels en arabe, français et darija. Il utilise une architecture transformer optimisée avec 70 milliards de paramètres, fine-tunée sur des données souveraines hébergées dans nos datacenters à Alger et Oran.',
    lang: 'fr',
  },
  {
    role: 'user',
    content: 'واش تقدر تعاونني في الدارجة؟',
    lang: 'dz',
  },
  {
    role: 'assistant',
    content: 'واه طبعاً! AtlasDZ مفهمش بصح الدارجة الجزائرية. قادر نعاونك في أي حاجة — من الأسئلة العامة حتى التحليل القانوني، كيما تحب. شنو تحتاجه؟',
    lang: 'dz',
  },
];

export const documentAnalysisResult = {
  filename: 'عقد_الشراكة_2024.pdf',
  pages: 24,
  language: 'العربية + الفرنسية',
  processingTime: '3.2 ثانية',
  entities: [
    { type: 'شخص', value: 'رشيد خنوسي', confidence: 99 },
    { type: 'شخص', value: 'كريم بن علي', confidence: 97 },
    { type: 'منظمة', value: 'AtlasDZ AI SPA', confidence: 100 },
    { type: 'منظمة', value: 'وزارة الرقمنة والإحصاء', confidence: 98 },
    { type: 'تاريخ', value: '15 يناير 2024', confidence: 100 },
    { type: 'مبلغ مالي', value: '450,000,000 دج', confidence: 96 },
    { type: 'موقع', value: 'الجزائر العاصمة', confidence: 100 },
    { type: 'رقم العقد', value: 'AZ-2024-0892', confidence: 100 },
  ],
  risks: [
    { level: 'high', label: 'بند الفسخ التلقائي', desc: 'المادة 14 تحتوي على شروط فسخ غامضة — يُنصح بالمراجعة القانونية' },
    { level: 'medium', label: 'التزام التأمين', desc: 'لم يُحدد نوع التأمين المطلوب في المادة 22' },
    { level: 'low', label: 'تعارض التواريخ', desc: 'تاريخ التوقيع في الصفحة 3 يختلف عن الصفحة 18 بيوم واحد' },
  ],
  summary: 'عقد شراكة استراتيجية بين AtlasDZ AI وجهة حكومية لتطوير حلول الذكاء الاصطناعي لصالح الإدارة العمومية. العقد صحيح قانونياً بشكل عام مع ملاحظة بعض البنود التي تستوجب مراجعة دقيقة.',
};

export const gpuMetrics = [
  { id: 'GPU-01', name: 'H100 Node Alpha', usage: 87, temp: 72, vram: '79/80 GB', status: 'active' },
  { id: 'GPU-02', name: 'H100 Node Beta', usage: 64, temp: 68, vram: '51/80 GB', status: 'active' },
  { id: 'GPU-03', name: 'A100 Node Gamma', usage: 91, temp: 75, vram: '38/40 GB', status: 'critical' },
  { id: 'GPU-04', name: 'A100 Node Delta', usage: 23, temp: 52, vram: '9/40 GB', status: 'idle' },
  { id: 'GPU-05', name: 'RTX 4090 Cluster', usage: 55, temp: 61, vram: '18/24 GB', status: 'active' },
];

export const activeModels = [
  { name: 'Atlas Ultra 2.0', requests: '1.2M/day', latency: '180ms', status: 'online', load: 87 },
  { name: 'Atlas Legal', requests: '340K/day', latency: '220ms', status: 'online', load: 45 },
  { name: 'Atlas Vision', requests: '89K/day', latency: '310ms', status: 'online', load: 32 },
  { name: 'Atlas Embed v3', requests: '4.1M/day', latency: '45ms', status: 'online', load: 71 },
  { name: 'Atlas Fast', requests: '2.8M/day', latency: '65ms', status: 'maintenance', load: 0 },
];

export const activityFeed = [
  { time: '14:32:01', event: 'طلب استيعاب — Atlas Embed v3', type: 'api', user: 'EPIC•DZ' },
  { time: '14:31:58', event: 'تحليل وثيقة — Atlas Legal', type: 'doc', user: 'BNA Bank' },
  { time: '14:31:45', event: 'جلسة دردشة جديدة — Atlas Ultra', type: 'chat', user: 'AADL Portal' },
  { time: '14:31:39', event: 'توليد نص — Atlas Pro 1.5', type: 'api', user: 'Ooredoo DZ' },
  { time: '14:31:22', event: 'تحليل وثيقة — Atlas Legal', type: 'doc', user: 'Ministère Finance' },
  { time: '14:31:10', event: 'تعرف على الكيانات — Atlas Ultra', type: 'api', user: 'Sonatrach' },
  { time: '14:30:55', event: 'جلسة دردشة — Atlas Fast', type: 'chat', user: 'ENIE' },
  { time: '14:30:41', event: 'طلب استيعاب — Atlas Embed v3', type: 'api', user: 'Djezzy' },
];

export const usageStats = [
  { label: 'الطلبات اليوم', value: '2,847,291', change: '+12.4%', up: true },
  { label: 'المستخدمون النشطون', value: '1,243', change: '+8.1%', up: true },
  { label: 'متوسط زمن الاستجابة', value: '142ms', change: '-5.2%', up: true },
  { label: 'معدل النجاح', value: '99.97%', change: '+0.02%', up: true },
];

export const apiEndpoints = [
  {
    id: 'chat',
    name: 'Chat Completions',
    nameAr: 'إكمال المحادثة',
    method: 'POST',
    endpoint: '/v1/chat/completions',
    desc: 'توليد ردود محادثة ذكية مع دعم كامل للعربية والفرنسية والدارجة',
    code: `curl -X POST https://api.atlasdz.ai/v1/chat/completions \\
  -H "Authorization: Bearer $ATLAS_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "atlas-ultra-2.0",
    "messages": [
      {
        "role": "system",
        "content": "أنت مساعد ذكاء اصطناعي جزائري متخصص."
      },
      {
        "role": "user", 
        "content": "اشرح لي مفهوم الذكاء الاصطناعي السيادي"
      }
    ],
    "max_tokens": 1024,
    "temperature": 0.7,
    "language": "ar"
  }'`,
    response: `{
  "id": "chatcmpl-atlas-7f8a9b",
  "object": "chat.completion",
  "model": "atlas-ultra-2.0",
  "choices": [{
    "message": {
      "role": "assistant",
      "content": "الذكاء الاصطناعي السيادي هو..."
    },
    "finish_reason": "stop"
  }],
  "usage": {
    "prompt_tokens": 42,
    "completion_tokens": 187,
    "total_tokens": 229
  }
}`,
  },
  {
    id: 'embeddings',
    name: 'Embeddings',
    nameAr: 'الاستيعاب الدلالي',
    method: 'POST',
    endpoint: '/v1/embeddings',
    desc: 'تحويل النصوص إلى متجهات دلالية عالية الجودة',
    code: `curl -X POST https://api.atlasdz.ai/v1/embeddings \\
  -H "Authorization: Bearer $ATLAS_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "atlas-embed-v3",
    "input": [
      "مرحبا بكم في منصة AtlasDZ",
      "Bienvenue sur la plateforme AtlasDZ"
    ],
    "encoding_format": "float"
  }'`,
    response: `{
  "object": "list",
  "model": "atlas-embed-v3",
  "data": [{
    "object": "embedding",
    "index": 0,
    "embedding": [0.0234, -0.0891, 0.1203, ...]
  }],
  "usage": {
    "prompt_tokens": 18,
    "total_tokens": 18
  }
}`,
  },
  {
    id: 'documents',
    name: 'Document Analysis',
    nameAr: 'تحليل الوثائق',
    method: 'POST',
    endpoint: '/v1/documents/analyze',
    desc: 'تحليل الوثائق القانونية والإدارية واستخراج الكيانات',
    code: `curl -X POST https://api.atlasdz.ai/v1/documents/analyze \\
  -H "Authorization: Bearer $ATLAS_API_KEY" \\
  -F "file=@contract.pdf" \\
  -F "analysis_type=legal_review" \\
  -F "extract_entities=true" \\
  -F "risk_assessment=true" \\
  -F "language=ar"`,
    response: `{
  "document_id": "doc_az_2024_0892",
  "status": "completed",
  "pages": 24,
  "entities": {
    "persons": ["رشيد خنوسي"],
    "organizations": ["AtlasDZ AI SPA"],
    "dates": ["2024-01-15"],
    "amounts": ["450000000 DZD"]
  },
  "risks": [{
    "level": "high",
    "clause": "Article 14",
    "description": "Ambiguous termination clause"
  }]
}`,
  },
  {
    id: 'ner',
    name: 'Named Entity Recognition',
    nameAr: 'استخراج الكيانات',
    method: 'POST',
    endpoint: '/v1/ner',
    desc: 'التعرف على الكيانات المسماة في النصوص العربية والفرنسية',
    code: `curl -X POST https://api.atlasdz.ai/v1/ner \\
  -H "Authorization: Bearer $ATLAS_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "atlas-ultra-2.0",
    "text": "وقّع رشيد خنوسي على عقد مع شركة سوناطراك في الجزائر العاصمة",
    "entity_types": ["PERSON", "ORG", "GPE", "DATE", "MONEY"]
  }'`,
    response: `{
  "entities": [
    {"text": "رشيد خنوسي", "type": "PERSON", "confidence": 0.99},
    {"text": "سوناطراك", "type": "ORG", "confidence": 0.98},
    {"text": "الجزائر العاصمة", "type": "GPE", "confidence": 1.0}
  ],
  "processing_time_ms": 87
}`,
  },
];

export const teamMembers = [
  {
    name: 'رشيد خنوسي',
    nameFr: 'Rachid Khennouci',
    role: 'المؤسس والرئيس التنفيذي',
    roleFr: 'Fondateur & CEO',
    bio: 'رائد في مجال الذكاء الاصطناعي السيادي، بخبرة تمتد لأكثر من 15 عاماً في تطوير الأنظمة الذكية للقطاع الحكومي والصناعي الجزائري.',
    avatar: '👤',
    initials: 'RK',
    linkedin: '#',
    tags: ['AI Strategy', 'NLP', 'Sovereign AI'],
    featured: true,
  },
  {
    name: 'سارة بن يوسف',
    nameFr: 'Sarah Benyoucef',
    role: 'مديرة التقنية',
    roleFr: 'CTO',
    bio: 'مهندسة تعلم آلي متخصصة في بنى المحولات وتدريب النماذج اللغوية الكبيرة.',
    avatar: '👤',
    initials: 'SB',
    linkedin: '#',
    tags: ['ML Engineering', 'Transformers', 'MLOps'],
    featured: false,
  },
  {
    name: 'أمين حداد',
    nameFr: 'Amine Haddad',
    role: 'مدير المنتج',
    roleFr: 'CPO',
    bio: 'خبير في تصميم منتجات الذكاء الاصطناعي للسوق الجزائري والمغاربي.',
    avatar: '👤',
    initials: 'AH',
    linkedin: '#',
    tags: ['Product Design', 'UX Research', 'Arabic NLP'],
    featured: false,
  },
  {
    name: 'ياسمين قاسي',
    nameFr: 'Yasmine Kassi',
    role: 'باحثة رئيسية',
    roleFr: 'Lead Researcher',
    bio: 'دكتوراه في معالجة اللغة الطبيعية من جامعة USTHB، متخصصة في الدارجة الجزائرية.',
    avatar: '👤',
    initials: 'YK',
    linkedin: '#',
    tags: ['NLP Research', 'Darija', 'Linguistics'],
    featured: false,
  },
  {
    name: 'كريم منصوري',
    nameFr: 'Karim Mansouri',
    role: 'مهندس البنية التحتية',
    roleFr: 'Infrastructure Lead',
    bio: 'متخصص في بنى الحوسبة المحلية عالية الأداء وأمن البيانات السيادية.',
    avatar: '👤',
    initials: 'KM',
    linkedin: '#',
    tags: ['HPC', 'Security', 'DevOps'],
    featured: false,
  },
];

export const roadmapItems = [
  {
    quarter: 'Q1 2024',
    status: 'done',
    title: 'إطلاق AtlasDZ Alpha',
    titleFr: 'Lancement AtlasDZ Alpha',
    items: ['Atlas-LLM 1.0 — 13B parameters', 'واجهة الدردشة الأساسية', 'API تجريبي للشركاء'],
  },
  {
    quarter: 'Q2 2024',
    status: 'done',
    title: 'توسع البنية التحتية',
    titleFr: 'Expansion Infrastructure',
    items: ['حزمة GPU تضم 40× H100', 'Atlas Legal — نموذج متخصص', 'لوحة تحكم المؤسسات'],
  },
  {
    quarter: 'Q3 2024',
    status: 'done',
    title: 'Atlas Ultra 2.0',
    titleFr: 'Atlas Ultra 2.0',
    items: ['70B parameters — أقوى نموذج', 'دعم الدارجة المتقدم', 'تحليل الوثائق القانونية'],
  },
  {
    quarter: 'Q4 2024',
    status: 'current',
    title: 'المرحلة الحكومية',
    titleFr: 'Phase Gouvernementale',
    items: ['شراكات مع 5 وزارات', 'Atlas Vision — رؤية حاسوبية', 'منصة SaaS للمؤسسات'],
  },
  {
    quarter: 'Q1 2025',
    status: 'upcoming',
    title: 'التوسع المغاربي',
    titleFr: 'Expansion Maghrébine',
    items: ['Atlas Maghreb — نموذج إقليمي', 'شراكات تونس والمغرب', 'دعم الأمازيغية تيفيناغ'],
  },
  {
    quarter: 'Q2 2025',
    status: 'upcoming',
    title: 'Atlas AGI Research',
    titleFr: 'Atlas AGI Research',
    items: ['مختبر بحث AGI جزائري', 'نشر الأبحاث دولياً', 'برنامج المنح للباحثين'],
  },
];
