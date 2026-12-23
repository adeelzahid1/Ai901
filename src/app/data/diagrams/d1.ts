import { DiagramData, tr } from './types';

/** Diagrams of domain 1: AI concepts and capabilities. */
export const D1_DIAGRAMS: DiagramData[] = [
  // ---- 1.1 Responsible AI ----------------------------------------------------------------------
  {
    id: 'principles',
    note: 'fairness',
    kind: 'ring',
    title: tr('Six principles, six questions', 'Chhe usool, chhe sawal'),
    caption: tr(
      'Find the question that the exam scenario asks. It leads to the principle.',
      'Dekhein ke exam ka scenario kaunsa sawal pooch raha hai. Wohi aap ko usool tak le jata hai.',
    ),
    center: { title: tr('Responsible AI', 'Zimmedar AI') },
    steps: [
      { title: 'Fairness', text: tr('Equally good results for every group?', 'Kya har group ko barabar achay nateeje milte hain?'), tone: 'plain' },
      { title: 'Reliability and safety', text: tr('Does it work in rare cases, without harm?', 'Kya nayab cases mein bhi baghair nuqsan chalta hai?'), tone: 'plain' },
      { title: 'Privacy and security', text: tr('Who may see the data?', 'Data kaun dekh sakta hai?'), tone: 'plain' },
      { title: 'Inclusiveness', text: tr('Can everybody use it?', 'Kya sab istemal kar sakte hain?'), tone: 'plain' },
      { title: 'Transparency', text: tr('Do people know it is AI, and why this result?', 'Kya logon ko pata hai ke ye AI hai, aur ye nateeja kyun?'), tone: 'plain' },
      { title: 'Accountability', text: tr('Who answers for it?', 'Jawabdeh kaun hai?'), tone: 'plain' },
    ],
  },
  {
    id: 'fairness-average',
    note: 'fairness',
    kind: 'bars',
    title: tr('A good average can hide an unfair result', 'Acha average na-insaafi chhupa sakta hai'),
    caption: tr(
      'The same model, measured twice: once for everybody and once per group.',
      'Wohi model, do dafa naapa gaya: ek dafa sab ke liye aur ek dafa har group ke liye.',
    ),
    groups: [
      {
        title: tr('Everybody together', 'Sab ek saath'),
        text: tr('Looks fine', 'Theek lagta hai'),
        bars: [{ label: tr('Correct', 'Sahi'), value: 94 }],
      },
      {
        title: tr('Split by group', 'Group ke hisaab se'),
        text: tr('Group B (8% of the people) gets worse results', 'Group B (8% log) ko kharab nateeje milte hain'),
        bars: [
          { label: 'Group A', value: 96 },
          { label: 'Group B', value: 71, tone: 'bad' },
        ],
      },
    ],
  },
  {
    id: 'guardrail-path',
    note: 'reliability-safety',
    kind: 'flow',
    title: tr('Guardrails check twice', 'Guardrails do dafa jaanchte hain'),
    caption: tr(
      'The first check stops bad input before the model sees it. The second one stops bad output before the user sees it.',
      'Pehli jaanch kharab input ko model tak nahi jane deti. Doosri jaanch kharab output ko user tak nahi jane deti.',
    ),
    steps: [
      { title: tr('User input', 'User ka input'), tone: 'plain' },
      { title: tr('Input check', 'Input ki jaanch'), text: tr('Harmful text, prompt attacks', 'Nuqsan deh text, prompt attacks'), tone: 'warn' },
      { title: 'Model' },
      { title: tr('Output check', 'Output ki jaanch'), text: tr('Harmful text, protected material', 'Nuqsan deh text, protected material'), tone: 'warn' },
      { title: tr('Answer', 'Jawab'), tone: 'ok' },
    ],
  },
  {
    id: 'guardrail-levels',
    note: 'reliability-safety',
    kind: 'matrix',
    title: tr('Blocking level and severity', 'Blocking level aur severity'),
    caption: tr(
      'The exam likes this trap: the level High is the strictest one, because it also blocks low severity.',
      'Exam ka pasandeeda dhoka: High sab se sakht level hai, kyunke woh low severity bhi block karta hai.',
    ),
    corner: tr('Blocking level ↓ · Content severity →', 'Blocking level ↓ · Content ki severity →'),
    cols: ['Low', 'Medium', 'High'],
    rows: [
      {
        head: { title: 'Low', text: tr('least strict', 'sab se naram') },
        cells: [
          { title: tr('Passes', 'Guzar jata hai') },
          { title: tr('Passes', 'Guzar jata hai') },
          { title: tr('Blocked', 'Block'), tone: 'bad' },
        ],
      },
      {
        head: { title: 'Medium' },
        cells: [
          { title: tr('Passes', 'Guzar jata hai') },
          { title: tr('Blocked', 'Block'), tone: 'bad' },
          { title: tr('Blocked', 'Block'), tone: 'bad' },
        ],
      },
      {
        head: { title: 'High', text: tr('strictest', 'sab se sakht') },
        cells: [
          { title: tr('Blocked', 'Block'), tone: 'bad' },
          { title: tr('Blocked', 'Block'), tone: 'bad' },
          { title: tr('Blocked', 'Block'), tone: 'bad' },
        ],
      },
    ],
  },
  {
    id: 'error-gates',
    note: 'privacy-security',
    kind: 'ladder',
    title: tr('The gates of a request', 'Ek request ke darwazay'),
    caption: tr(
      'Each status code belongs to one question. The order is simplified, but it helps you to remember the codes.',
      'Har status code ek sawal se jura hai. Tarteeb aasan ki gayi hai, magar codes yaad rakhne mein madad deti hai.',
    ),
    hit: 'no',
    rungs: [
      { ask: tr('Do I know who you are?', 'Kya main jaanta hoon ke aap kaun hain?'), then: { title: '401', text: tr('Check key or token', 'Key ya token dekhein'), tone: 'bad' } },
      { ask: tr('Are you allowed to do this?', 'Kya aap ko is ki ijazat hai?'), then: { title: '403', text: tr('Assign a role', 'Role dein'), tone: 'bad' } },
      { ask: tr('Does the deployment or path exist?', 'Kya deployment ya path mojood hai?'), then: { title: '404', text: tr('Check name and endpoint', 'Naam aur endpoint dekhein'), tone: 'bad' } },
      { ask: tr('Is there capacity left?', 'Kya capacity baqi hai?'), then: { title: '429', text: tr('Wait, then retry with longer pauses', 'Intezar karein, phir lambe waqfon se dobara'), tone: 'warn' } },
      { ask: tr('Is the request valid and harmless?', 'Kya request durust aur be-zarar hai?'), then: { title: '400', text: tr('Fix or rephrase it, do not retry', 'Theek karein ya alfaaz badlein, retry nahi'), tone: 'bad' } },
    ],
    last: { title: '200', text: tr('Read the answer', 'Jawab parhein'), tone: 'ok' },
  },
  {
    id: 'inclusive-design',
    note: 'inclusiveness',
    kind: 'fan',
    title: tr('One solution, many people', 'Ek hal, bohat se log'),
    caption: tr(
      'A design for the permanent case also helps in the temporary and the situational one.',
      'Mustaqil case ke liye bana design aarzi aur waqti halat mein bhi madad deta hai.',
    ),
    source: { title: tr('Only one hand is free', 'Sirf ek haath khaali hai'), tone: 'plain' },
    branches: [
      { title: tr('Permanent', 'Mustaqil'), steps: [{ title: tr('One arm', 'Ek baazu') }] },
      { title: tr('Temporary', 'Aarzi'), steps: [{ title: tr('A broken arm', 'Toota hua baazu') }] },
      { title: tr('Situational', 'Halat ki wajah se'), steps: [{ title: tr('Holding a baby', 'God mein bacha') }] },
    ],
    targets: [{ title: tr('Control by voice', 'Awaaz se control'), text: tr('helps all three', 'teenon ki madad karta hai'), tone: 'ok' }],
  },
  {
    id: 'transparency-levels',
    note: 'transparency',
    kind: 'fan',
    title: tr('Three levels of transparency', 'Transparency ke teen darjay'),
    caption: tr(
      'Global, local and counterfactual are three ways to explain the same decision.',
      'Global, local aur counterfactual ek hi faislay ko samjhane ke teen tareeqay hain.',
    ),
    source: { title: tr('AI says: loan rejected', 'AI ka jawab: loan na-manzoor'), tone: 'plain' },
    branches: [
      { title: 'Disclosure', text: tr('That it is AI', 'Ke ye AI hai'), steps: [{ title: tr('“An AI system checked your request.”', '“Aap ki darkhwast AI system ne dekhi.”') }] },
      {
        title: 'Interpretability',
        text: tr('Why this result', 'Ye nateeja kyun'),
        steps: [
          { title: 'Global', text: tr('Which factors count most for all loans?', 'Tamam loans mein kaunse asbaab sab se aham hain?') },
          { title: 'Local', text: tr('Why was this request rejected?', 'Ye darkhwast kyun na-manzoor hui?') },
          { title: 'Counterfactual', text: tr('What must change for a yes?', 'Haan ke liye kya badalna hoga?') },
        ],
      },
      { title: 'Limits', text: tr('Where it fails', 'Kahan nakaam hota hai'), steps: [{ title: tr('“Not made for company loans.”', '“Companies ke loans ke liye nahi bana.”') }] },
    ],
  },
  {
    id: 'accountability-chain',
    note: 'accountability',
    kind: 'flow',
    title: tr('A person for every step', 'Har qadam par ek insan'),
    caption: tr(
      'The AI system does the work. People stay responsible from the first idea to the emergency stop.',
      'Kaam AI system karta hai. Pehle khayal se le kar emergency stop tak zimmedar insan hain.',
    ),
    steps: [
      { title: tr('Assess', 'Andaza'), text: tr('Impact assessment: who could be harmed?', 'Impact assessment: kis ko nuqsan ho sakta hai?') },
      { title: tr('Approve', 'Manzoori'), text: tr('Review board allows the use', 'Review board ijazat deta hai') },
      { title: tr('Own', 'Malik'), text: tr('A named owner runs the system', 'Ek namzad malik system chalata hai') },
      { title: tr('Watch', 'Nigrani'), text: tr('Somebody reads logs and complaints', 'Koi logs aur shikayat parhta hai') },
      { title: tr('Stop', 'Rokna'), text: tr('Somebody can switch it off', 'Koi isay band kar sakta hai'), tone: 'warn' },
    ],
  },

  // ---- 1.2 How generative models work ------------------------------------------------------------
  {
    id: 'generate-loop',
    note: 'genai-how',
    kind: 'ring',
    title: tr('How a model writes: one token at a time', 'Model kaise likhta hai: ek waqt mein ek token'),
    caption: tr(
      'The answer does not come in one piece. The model goes around this circle for every single token.',
      'Jawab ek saath nahi banta. Model har ek token ke liye ye chakkar lagata hai.',
    ),
    center: { title: tr('Text so far', 'Ab tak ka text'), text: tr('must fit into the context window', 'context window mein aana chahiye'), tone: 'plain' },
    steps: [
      { title: 'Tokens', text: tr('Text is cut into pieces', 'Text tukron mein bantta hai') },
      { title: 'Embeddings', text: tr('Each token becomes a vector', 'Har token vector banta hai') },
      { title: 'Attention', text: tr('Which other tokens matter?', 'Kaunse doosre tokens aham hain?') },
      { title: tr('Probabilities', 'Imkaan'), text: tr('A value for every next token', 'Har agle token ke liye ek value') },
      { title: tr('Choose one', 'Ek chunna'), text: tr('Add it to the text', 'Text mein jor dena') },
    ],
    loop: tr('Repeat with the longer text until the answer ends', 'Lambe text ke saath dohrayein, jab tak jawab khatam na ho'),
  },
  {
    id: 'next-token',
    note: 'genai-how',
    kind: 'bars',
    title: tr('What comes next?', 'Aage kya aayega?'),
    caption: tr(
      'With one clear winner the answer is nearly always the same. With many likely tokens it changes from run to run.',
      'Ek wazeh jeetne wala ho to jawab taqreeban hamesha wohi hota hai. Kai mumkina tokens hon to har dafa badalta hai.',
    ),
    groups: [
      {
        title: '“The capital of France is …”',
        text: tr('One clear winner', 'Ek wazeh jeetne wala'),
        bars: [
          { label: 'Paris', value: 97 },
          { label: 'a', value: 2 },
          { label: 'located', value: 1 },
        ],
      },
      {
        title: '“My favorite color is …”',
        text: tr('Many likely tokens', 'Kai mumkina tokens'),
        bars: [
          { label: 'blue', value: 34 },
          { label: 'green', value: 25 },
          { label: 'red', value: 22 },
          { label: 'purple', value: 19 },
        ],
      },
    ],
  },
  {
    id: 'embeddings-map',
    note: 'genai-how',
    kind: 'map',
    title: tr('Embeddings: near means similar', 'Embeddings: qareeb matlab milta julta'),
    caption: tr(
      'Real vectors have hundreds of numbers or more. Drawn with only two, words with a similar meaning still end up close together (cosine near 1).',
      'Asal vectors mein sainkron ya zyada numbers hote hain. Sirf do numbers se banayein to bhi milte julte matlab wale alfaaz qareeb aate hain (cosine 1 ke qareeb).',
    ),
    groups: [
      {
        label: tr('Animals', 'Jaanwar'),
        x: 24,
        y: 34,
        points: [
          { label: 'cat', x: 16, y: 26 },
          { label: 'dog', x: 26, y: 35 },
          { label: 'lion', x: 15, y: 45 },
        ],
      },
      {
        label: tr('Vehicles', 'Gariyan'),
        x: 76,
        y: 34,
        points: [
          { label: 'car', x: 68, y: 26 },
          { label: 'bus', x: 78, y: 35 },
          { label: 'truck', x: 67, y: 45 },
        ],
      },
      {
        label: tr('Fruit', 'Phal'),
        x: 50,
        y: 75,
        points: [
          { label: 'apple', x: 41, y: 66 },
          { label: 'mango', x: 50, y: 76 },
          { label: 'banana', x: 40, y: 86 },
        ],
      },
    ],
  },
  {
    id: 'technique-picker',
    note: 'genai-how',
    kind: 'ladder',
    title: tr('Prompt, RAG or fine-tuning?', 'Prompt, RAG ya fine-tuning?'),
    caption: tr(
      'Start with the cheapest change. Facts belong in RAG, behavior belongs in fine-tuning.',
      'Sab se sasti tabdeeli se shuru karein. Haqaiq RAG mein, rawaiya fine-tuning mein.',
    ),
    hit: 'yes',
    rungs: [
      {
        ask: tr('Is the task unclear to the model?', 'Kya model ko kaam wazeh nahi?'),
        then: { title: 'Prompt engineering', text: tr('Role, task, examples, format', 'Role, kaam, misaalein, format') },
      },
      {
        ask: tr('Are private or changing facts missing?', 'Kya zaati ya badalte haqaiq ghayab hain?'),
        then: { title: 'RAG', text: tr('Search your data for each question', 'Har sawal par apna data talash') },
      },
      {
        ask: tr('Is the style or format still wrong, in spite of good prompts?', 'Kya achay prompts ke bawajood andaz ya format ghalat hai?'),
        then: { title: 'Fine-tuning', text: tr('Train with many examples', 'Bohat si misaalon se training') },
      },
    ],
    last: { title: tr('Leave it as it is', 'Aise hi rehne dein'), text: tr('and keep testing', 'aur test karte rahein'), tone: 'ok' },
  },
  {
    id: 'rag-architecture',
    note: 'genai-how',
    kind: 'tracks',
    title: tr('RAG: two phases, one index', 'RAG: do marahil, ek index'),
    caption: tr(
      'The first phase runs before anybody asks. The second one runs for every question.',
      'Pehla marhala kisi ke poochne se pehle chalta hai. Doosra har sawal par chalta hai.',
    ),
    first: {
      title: tr('1. Prepare (once, then on changes)', '1. Tayyari (ek dafa, phir tabdeeli par)'),
      steps: [
        { title: 'Documents', tone: 'plain' },
        { title: 'Extract', text: tr('Load and clean the text', 'Text lena aur saaf karna') },
        { title: 'Chunk', text: tr('Focused passages, small overlap', 'Markooz hissay, thora overlap') },
        { title: 'Embed', text: tr('One vector per chunk', 'Har chunk ka vector') },
      ],
    },
    shared: { title: 'Search index', text: tr('Chunks, vectors, metadata', 'Chunks, vectors, metadata'), tone: 'warn' },
    second: {
      title: tr('2. Answer (for each question)', '2. Jawab (har sawal par)'),
      steps: [
        { title: tr('Question', 'Sawal'), tone: 'plain' },
        { title: 'Retrieve', text: tr('Keyword, vector or hybrid search', 'Keyword, vector ya hybrid talash') },
        { title: 'Augment', text: tr('Question + passages + rules', 'Sawal + hissay + usool') },
        { title: 'Generate', text: tr('Answer with citations', 'Citations ke saath jawab'), tone: 'ok' },
      ],
    },
  },

  // ---- 1.3 Models, deployment, parameters --------------------------------------------------------
  {
    id: 'model-map',
    note: 'model-choice',
    kind: 'routes',
    title: tr('Input and output decide the model', 'Input aur output se model tay hota hai'),
    caption: tr(
      'Read the scenario, note what goes in and what must come out, then find the row.',
      'Scenario parhein, likhein ke kya andar jata hai aur kya bahar aana chahiye, phir row dhoondein.',
    ),
    heads: ['Input', 'Model', 'Output'],
    rows: [
      { from: { icon: 'text', label: 'Text' }, via: { title: 'Language model' }, to: { icon: 'text', label: tr('New text', 'Naya text') } },
      { from: { icon: 'image', label: tr('Picture + question', 'Tasveer + sawal') }, via: { title: 'Multimodal model' }, to: { icon: 'text', label: tr('Text about the picture', 'Tasveer ke baare mein text') } },
      { from: { icon: 'text', label: tr('Description', 'Tafseel') }, via: { title: 'Image model' }, to: { icon: 'image', label: tr('New picture', 'Nayi tasveer') } },
      { from: { icon: 'audio', label: tr('Spoken question', 'Bola hua sawal') }, via: { title: 'Audio model' }, to: { icon: 'audio', label: tr('Spoken answer', 'Bola hua jawab') } },
      { from: { icon: 'text', label: 'Text' }, via: { title: 'Embedding model' }, to: { icon: 'numbers', label: tr('Vector for search by meaning', 'Matlab se talash ke liye vector') } },
    ],
  },
  {
    id: 'deployment-matrix',
    note: 'deploy-config',
    kind: 'matrix',
    title: tr('Two questions, one deployment type', 'Do sawal, ek deployment type'),
    caption: tr(
      'Where may prompts be processed, and how does the traffic look? Stored data stays in your Azure geography in every case.',
      'Prompts kahan process ho sakte hain, aur traffic kaisa hai? Mehfooz data har surat mein aap ki Azure geography mein rehta hai.',
    ),
    corner: tr('Processed where? ↓ · Traffic →', 'Process kahan? ↓ · Traffic →'),
    cols: [
      tr('Changing: pay per token', 'Badalta: fi token paise'),
      tr('Steady and high: reserved units (PTU)', 'Mustaqil aur zyada: mukhtas units (PTU)'),
      tr('Not urgent: 50% less, 24 h', 'Ghair fauri: 50% kam, 24 ghante'),
    ],
    rows: [
      {
        head: { title: 'Global', text: tr('any Azure region', 'koi bhi Azure region') },
        cells: [{ title: 'Global Standard', text: tr('start here', 'yahan se shuru'), tone: 'ok' }, { title: 'Global Provisioned', tone: 'accent' }, { title: 'Global Batch', tone: 'accent' }],
      },
      {
        head: { title: 'Data Zone', text: tr('EU, US or Asia Pacific', 'EU, US ya Asia Pacific') },
        cells: [{ title: 'Data Zone Standard', tone: 'accent' }, { title: 'Data Zone Provisioned', tone: 'accent' }, { title: 'Data Zone Batch', tone: 'accent' }],
      },
      {
        head: { title: tr('One geography', 'Ek geography') },
        cells: [{ title: 'Standard', tone: 'accent' }, { title: 'Regional Provisioned', tone: 'accent' }, { title: '–' }],
      },
    ],
  },
  {
    id: 'sampling',
    note: 'deploy-config',
    kind: 'bars',
    title: tr('What temperature and top_p do', 'temperature aur top_p kya karte hain'),
    caption: tr(
      'Prompt: “My favorite color is …”. Temperature changes the shape of the chances, top_p cuts off the unlikely end. Change one of them, not both.',
      'Prompt: “My favorite color is …”. Temperature imkaan ki shakal badalta hai, top_p kam imkaan wala sira kaat deta hai. Ek badlein, dono nahi.',
    ),
    groups: [
      {
        title: tr('Low temperature', 'Kam temperature'),
        text: tr('Nearly always the same word', 'Taqreeban hamesha wohi lafz'),
        bars: [
          { label: 'blue', value: 83 },
          { label: 'green', value: 12 },
          { label: 'red', value: 4 },
          { label: 'purple', value: 1 },
        ],
      },
      {
        title: tr('High temperature', 'Zyada temperature'),
        text: tr('More variety, more risk', 'Zyada variety, zyada khatra'),
        bars: [
          { label: 'blue', value: 38 },
          { label: 'green', value: 26 },
          { label: 'red', value: 20 },
          { label: 'purple', value: 16 },
        ],
      },
      {
        title: 'top_p = 0.8',
        text: tr('Only the likeliest tokens that together reach 80%', 'Sirf sab se mumkina tokens jo mil kar 80% tak pohnchein'),
        bars: [
          { label: 'blue', value: 45 },
          { label: 'green', value: 25 },
          { label: 'red', value: 18 },
          { label: 'purple', value: 12, off: true },
        ],
      },
    ],
  },

  // ---- 1.4 Workloads -----------------------------------------------------------------------------
  {
    id: 'workload-map',
    note: 'workload-scenarios',
    kind: 'routes',
    title: tr('Six workloads by input and output', 'Chhe workloads, input aur output se'),
    caption: tr(
      'Generative AI makes something new. Agentic AI also acts. The other four work with content that already exists.',
      'Generative AI kuch naya banata hai. Agentic AI kaam bhi karta hai. Baqi chaar mojooda content ke saath kaam karte hain.',
    ),
    heads: ['Input', 'Workload', 'Output'],
    rows: [
      { from: { icon: 'text', label: 'Prompt' }, via: { title: 'Generative AI' }, to: { icon: 'text', label: tr('New text, picture or code', 'Naya text, tasveer ya code') } },
      { from: { icon: 'text', label: tr('Goal', 'Maqsad') }, via: { title: 'Agentic AI' }, to: { icon: 'action', label: tr('Actions in other systems', 'Doosre systems mein kaam') } },
      { from: { icon: 'text', label: tr('Existing text', 'Mojooda text') }, via: { title: 'Text analysis' }, to: { icon: 'data', label: tr('Mood, names, topics, language', 'Mood, naam, topics, zabaan') } },
      { from: { icon: 'audio', label: tr('Voice (or text)', 'Awaaz (ya text)') }, via: { title: 'Speech' }, to: { icon: 'text', label: tr('Text (or voice)', 'Text (ya awaaz)') } },
      { from: { icon: 'image', label: tr('Photo, camera', 'Photo, camera') }, via: { title: 'Computer vision' }, to: { icon: 'data', label: tr('Labels, positions, text', 'Labels, jagah, text') } },
      { from: { icon: 'file', label: tr('Form, call, video', 'Form, call, video') }, via: { title: 'Information extraction' }, to: { icon: 'data', label: tr('Fields for a database', 'Database ke liye fields') } },
    ],
  },
  {
    id: 'agent-loop',
    note: 'workload-scenarios',
    kind: 'ring',
    title: tr('The loop of an agent', 'Agent ka chakkar'),
    caption: tr(
      'A chatbot answers once. An agent continues around the circle until the goal is reached.',
      'Chatbot ek dafa jawab deta hai. Agent maqsad poora hone tak chakkar jari rakhta hai.',
    ),
    center: { title: tr('Agent with a goal', 'Maqsad wala agent'), text: tr('“Move my meeting to Friday”', '“Meri meeting jumay par le jao”'), tone: 'plain' },
    steps: [
      { title: 'Plan', text: tr('What is the next step?', 'Agla qadam kya hai?') },
      { title: tr('Act', 'Kaam'), text: tr('Call a tool: read the calendar', 'Tool call: calendar parhna') },
      { title: tr('Observe', 'Dekhna'), text: tr('Read the result: 10:00 is free', 'Nateeja parhna: 10:00 khaali hai') },
      { title: tr('Check', 'Jaanch'), text: tr('Is the goal reached?', 'Kya maqsad poora hua?') },
    ],
    loop: tr('Not yet: plan the next step', 'Abhi nahi: agla qadam plan karein'),
    exit: { title: tr('Goal reached', 'Maqsad poora'), text: tr('Tell the user what was done. Risky actions need the OK of a person.', 'User ko batayein ke kya kiya. Khatarnak kaam ke liye insan ki ijazat chahiye.'), tone: 'ok' },
  },

  // ---- 1.5 Text analysis -------------------------------------------------------------------------
  {
    id: 'text-techniques',
    note: 'text-techniques',
    kind: 'anatomy',
    title: tr('One review, seven results', 'Ek review, saat nateeje'),
    caption: tr(
      'Every technique reads the same text, but each one returns something different.',
      'Har technique wohi text parhti hai, magar har ek alag cheez deti hai.',
    ),
    groups: [
      {
        title: tr('The text', 'Text'),
        tone: 'plain',
        parts: [{ label: tr('Hotel review', 'Hotel ka review'), text: '“I am Sara Khan. The room in Paris was lovely, but the breakfast was cold. Call me: 555-0142.”' }],
      },
      {
        title: tr('What comes back', 'Kya wapas aata hai'),
        tone: 'accent',
        parts: [
          { label: 'Language detection', text: 'English (en), 0.99' },
          { label: 'Key phrase extraction', text: 'room, Paris, breakfast' },
          { label: 'Named entity recognition', text: 'Sara Khan → Person · Paris → Location' },
          { label: 'PII detection', text: '“I am *********. … Call me: ********.”' },
          { label: 'Sentiment analysis', text: tr('mixed (one good and one bad sentence part)', 'mixed (jumlay ka ek hissa acha, ek bura)') },
          { label: 'Opinion mining', text: tr('room: lovely (positive) · breakfast: cold (negative)', 'room: lovely (positive) · breakfast: cold (negative)') },
          { label: 'Summarization', text: tr('“Lovely room, cold breakfast.” (abstractive: new words)', '“Lovely room, cold breakfast.” (abstractive: naye alfaaz)') },
        ],
      },
    ],
  },

  // ---- 1.6 Speech --------------------------------------------------------------------------------
  {
    id: 'speech-map',
    note: 'speech-features',
    kind: 'routes',
    title: tr('Speech features by input and output', 'Speech features, input aur output se'),
    caption: tr(
      'The direction gives the answer: from sound to text is recognition, from text to sound is synthesis.',
      'Simt se jawab milta hai: awaaz se text recognition hai, text se awaaz synthesis hai.',
    ),
    heads: ['Input', 'Feature', 'Output'],
    rows: [
      { from: { icon: 'audio', label: tr('Voice', 'Awaaz') }, via: { title: 'Speech to text', text: 'Recognition' }, to: { icon: 'text', label: 'Text' } },
      { from: { icon: 'text', label: 'Text' }, via: { title: 'Text to speech', text: 'Synthesis, SSML' }, to: { icon: 'audio', label: tr('Voice', 'Awaaz') } },
      { from: { icon: 'audio', label: tr('Voice in Urdu', 'Urdu mein awaaz') }, via: { title: 'Speech translation' }, to: { icon: 'text', label: tr('Text or voice in English', 'English mein text ya awaaz') } },
      { from: { icon: 'audio', label: tr('Meeting with several people', 'Kai logon ki meeting') }, via: { title: 'Diarization' }, to: { icon: 'text', label: tr('Speaker 1: … Speaker 2: …', 'Speaker 1: … Speaker 2: …') } },
      { from: { icon: 'audio', label: tr('Voice, language unknown', 'Awaaz, zabaan na-maloom') }, via: { title: 'Language identification' }, to: { icon: 'data', label: tr('One language from your list', 'Aap ki list mein se ek zabaan') } },
    ],
  },
  {
    id: 'transcription-picker',
    note: 'speech-features',
    kind: 'ladder',
    title: tr('Which transcription?', 'Kaunsi transcription?'),
    caption: tr('Ask when the text is needed and how many files there are.', 'Poochein ke text kab chahiye aur files kitni hain.'),
    hit: 'yes',
    rungs: [
      { ask: tr('Is somebody speaking right now?', 'Kya koi abhi bol raha hai?'), then: { title: 'Real-time transcription', text: tr('Live captions, dictation', 'Live captions, dictation') } },
      { ask: tr('Is one recording needed quickly?', 'Kya ek recording jaldi chahiye?'), then: { title: 'Fast transcription', text: tr('Text of a finished file, soon', 'Tayyar file ka text, jaldi') } },
    ],
    last: { title: 'Batch transcription', text: tr('Many stored files, result later', 'Bohat si mehfooz files, nateeja baad mein') },
  },

  // ---- 1.7 Vision, image generation, extraction --------------------------------------------------
  {
    id: 'vision-tasks',
    note: 'vision-imagegen',
    kind: 'picture',
    picture: 'vision',
    title: tr('One photo, six techniques', 'Ek photo, chhe techniques'),
    caption: tr('The photo is the same. Look at what each technique gives back.', 'Photo wohi hai. Dekhein ke har technique kya wapas deti hai.'),
    panels: [
      { title: 'Image classification', text: tr('One label for the whole picture: street, 0.97', 'Poori tasveer ka ek label: street, 0.97') },
      { title: 'Object detection', text: tr('Boxes, so you can count and locate: car 0.96, person 0.91', 'Boxes, taake gin aur dhoond sakein: car 0.96, person 0.91') },
      { title: 'Semantic segmentation', text: tr('A class for every pixel: sky, building, road, car, person, sign', 'Har pixel ki class: sky, building, road, car, person, sign') },
      { title: 'OCR', text: tr('The text in the picture: “BUS 42”', 'Tasveer ka text: “BUS 42”') },
      { title: 'Caption', text: tr('One sentence: “A person stands next to a red car at a bus stop.”', 'Ek jumla: “A person stands next to a red car at a bus stop.”') },
      { title: 'Tags', text: tr('Words for the search: street, car, person, sign, outdoor', 'Talash ke alfaaz: street, car, person, sign, outdoor') },
    ],
  },
  {
    id: 'diffusion',
    note: 'vision-imagegen',
    kind: 'picture',
    picture: 'diffusion',
    title: tr('Diffusion: a picture out of noise', 'Diffusion: shor se tasveer'),
    caption: tr(
      'Prompt: “a small house in front of green hills, sunny”. The model removes a little noise in each step, and the prompt says in which direction.',
      'Prompt: “a small house in front of green hills, sunny”. Model har qadam par thora shor hatata hai, aur prompt simt batata hai.',
    ),
    panels: [
      { title: tr('1. Random pixels', '1. Be-tarteeb pixels'), text: tr('Only noise', 'Sirf shor') },
      { title: tr('2. First shapes', '2. Pehli shaklein'), text: tr('Large areas appear', 'Bare hissay nazar aate hain') },
      { title: tr('3. Details', '3. Tafseelat'), text: tr('Less noise in every step', 'Har qadam par kam shor') },
      { title: tr('4. Finished picture', '4. Tayyar tasveer'), text: tr('Fits the prompt', 'Prompt ke mutabiq') },
    ],
  },
  {
    id: 'invoice-stages',
    note: 'extraction-techniques',
    kind: 'picture',
    picture: 'invoice',
    title: tr('From characters to meaning', 'Characters se matlab tak'),
    caption: tr(
      'OCR alone cannot say whether 12345 is an invoice number or a phone number. Layout and field extraction can.',
      'Sirf OCR nahi bata sakta ke 12345 invoice number hai ya phone number. Layout aur field extraction bata sakte hain.',
    ),
    panels: [
      { title: tr('1. OCR: characters', '1. OCR: characters'), text: tr('Which words are there, and where?', 'Kaunse alfaaz hain, aur kahan?') },
      { title: tr('2. Layout: structure', '2. Layout: structure'), text: tr('What belongs together?', 'Kya cheez kis ke saath hai?') },
      { title: tr('3. Fields: meaning', '3. Fields: matlab'), text: 'InvoiceNumber = 12345 (0.98), Total = 50.00 (0.96)' },
    ],
  },
  {
    id: 'confidence-gate',
    note: 'extraction-techniques',
    kind: 'ladder',
    title: tr('Who checks the values?', 'Values kaun jaanchta hai?'),
    caption: tr(
      'A higher threshold sends more documents to people and lets fewer mistakes through.',
      'Zyada threshold se zyada documents logon ke paas jate hain aur kam ghaltiyan guzarti hain.',
    ),
    hit: 'yes',
    rungs: [
      { ask: tr('Is a required field missing?', 'Kya koi zaroori field ghayab hai?'), then: { title: tr('A person fills it in', 'Insan bharta hai'), tone: 'warn' } },
      {
        ask: tr('Is the confidence below the threshold, for example 0.8?', 'Kya confidence threshold se kam hai, misaal 0.8?'),
        then: { title: tr('A person checks it', 'Insan jaanchta hai'), text: tr('The source shows the spot on the page', 'source page par jagah dikhata hai'), tone: 'warn' },
      },
    ],
    last: { title: 'Straight-through processing', text: tr('Saved without a person', 'Insan ke baghair save'), tone: 'ok' },
  },
];
