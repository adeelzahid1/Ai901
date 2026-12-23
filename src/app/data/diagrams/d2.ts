import { Box, DiagramData, tr } from './types';

const YES: Box = { title: '✓', text: tr('yes', 'haan'), tone: 'ok' };
const NO: Box = { title: '✗', text: tr('no', 'nahi') };

/** Diagrams of domain 2: AI solutions with Microsoft Foundry. */
export const D2_DIAGRAMS: DiagramData[] = [
  // ---- 2.1 Prompts -------------------------------------------------------------------------------
  {
    id: 'prompt-anatomy',
    note: 'prompts',
    kind: 'anatomy',
    title: tr('The parts of a good prompt', 'Achay prompt ke hissay'),
    caption: tr(
      'What always applies goes into the system message. What changes goes into the user message.',
      'Jo hamesha lagu hai woh system message mein. Jo badalta hai woh user message mein.',
    ),
    groups: [
      {
        title: 'System message',
        tone: 'accent',
        parts: [
          { label: 'Role', text: 'You are an assistant that reads customer reviews for a bicycle shop.' },
          { label: tr('Rules and limits', 'Usool aur hadein'), text: 'Use only the text of the review. If something is not in it, say so.' },
          { label: 'Format', text: 'Answer in one short sentence.' },
        ],
      },
      {
        title: tr('Example (few-shot)', 'Misaal (few-shot)'),
        tone: 'ok',
        parts: [
          { label: tr('Input', 'Input'), text: '### Fast delivery, but the bell was missing. ###' },
          { label: tr('Ideal output', 'Behtareen output'), text: 'Summary: Quick delivery, one part missing.' },
        ],
      },
      {
        title: 'User message',
        tone: 'warn',
        parts: [
          { label: tr('Task', 'Kaam'), text: 'Summarize the review between the ### marks.' },
          { label: tr('Data between delimiters', 'Delimiters ke darmiyan data'), text: '### The brakes are great, but delivery took two weeks. ###' },
          { label: 'Cue', text: 'Summary:' },
        ],
      },
    ],
  },
  {
    id: 'prompt-loop',
    note: 'prompts',
    kind: 'ring',
    title: tr('Improve a prompt step by step', 'Prompt ko qadam ba qadam behtar karein'),
    caption: tr(
      'Change only one thing per round. Otherwise you do not know what helped.',
      'Har chakkar mein sirf ek cheez badlein. Warna pata nahi chalega ke faida kis se hua.',
    ),
    center: { title: 'Prompt', text: tr('saved with its test cases', 'test cases ke saath mehfooz'), tone: 'plain' },
    steps: [
      { title: tr('Write', 'Likhein'), text: tr('Role, task, data, format', 'Role, kaam, data, format') },
      { title: 'Test', text: tr('Normal and hard cases', 'Aam aur mushkil cases') },
      { title: tr('Find the pattern', 'Pattern dhoondein'), text: tr('What goes wrong again and again?', 'Kya cheez baar baar ghalat hoti hai?') },
      { title: tr('Change one thing', 'Ek cheez badlein'), text: tr('A rule, an example or the data', 'Usool, misaal ya data') },
    ],
    loop: tr('Test again with the same cases', 'Unhi cases ke saath dobara test'),
  },

  // ---- 2.2 Portal --------------------------------------------------------------------------------
  {
    id: 'azure-levels',
    note: 'portal-deploy',
    kind: 'nest',
    title: tr('Boxes inside boxes', 'Dabbon ke andar dabbay'),
    caption: tr(
      'Your app talks to the innermost box. Models belong to the resource around it, the bill to the subscription.',
      'Aap ki app sab se andar wale dabbay se baat karti hai. Models us ke bahar wale resource ke hain, bill subscription ka.',
    ),
    levels: [
      { title: 'Tenant', text: tr('the organization: users and policies', 'idara: users aur policies') },
      { title: 'Subscription', text: tr('billing and quota', 'billing aur quota') },
      { title: 'Resource group', text: tr('a folder of resources', 'resources ka folder') },
      { title: 'Foundry resource', text: tr('model deployments, region, governance', 'model deployments, region, governance') },
      { title: 'Foundry project', text: tr('agents, files, evaluations, project endpoint', 'agents, files, evaluations, project endpoint') },
    ],
  },
  {
    id: 'roles-matrix',
    note: 'portal-deploy',
    kind: 'matrix',
    title: tr('Who may do what in Foundry', 'Foundry mein kaun kya kar sakta hai'),
    caption: tr(
      'Two traps: Foundry User builds but does not manage models, and Foundry Account Owner manages models but does not build.',
      'Do dhokay: Foundry User banata hai magar models manage nahi karta, aur Foundry Account Owner models manage karta hai magar banata nahi.',
    ),
    corner: tr('Role', 'Role'),
    cols: [
      tr('Talk to agents', 'Agents se baat'),
      tr('Build in a project', 'Project mein banana'),
      tr('Publish agents', 'Agents publish'),
      tr('Manage models', 'Models manage'),
      tr('Assign roles', 'Roles dena'),
    ],
    rows: [
      { head: { title: 'Foundry Agent Consumer' }, cells: [YES, NO, NO, NO, NO] },
      { head: { title: 'Foundry User' }, cells: [YES, YES, NO, NO, NO] },
      { head: { title: 'Foundry Project Manager' }, cells: [YES, YES, YES, NO, { title: '✓', text: tr('Foundry User only', 'sirf Foundry User'), tone: 'warn' }] },
      { head: { title: 'Foundry Account Owner' }, cells: [NO, NO, NO, YES, { title: '✓', text: tr('certain roles', 'chand roles'), tone: 'warn' }] },
      { head: { title: 'Foundry Owner' }, cells: [YES, YES, YES, YES, { title: '✓', text: tr('certain roles', 'chand roles'), tone: 'warn' }] },
    ],
  },

  // ---- 2.3 Chat client ---------------------------------------------------------------------------
  {
    id: 'chat-lanes',
    note: 'sdk-chat-client',
    kind: 'lanes',
    title: tr('What happens behind a chat client', 'Chat client ke peeche kya hota hai'),
    caption: tr(
      'No key in the code: the app gets a token from Entra ID and sends it with each request.',
      'Code mein koi key nahi: app Entra ID se token leti hai aur har request ke saath bhejti hai.',
    ),
    actors: [tr('Your app', 'Aap ki app'), 'Entra ID', tr('Foundry project', 'Foundry project')],
    messages: [
      { from: 0, to: 1, text: tr('DefaultAzureCredential asks for a token', 'DefaultAzureCredential token mangta hai') },
      { from: 1, to: 0, text: 'Token' },
      { from: 0, to: 2, text: tr('responses.create: deployment name, instructions, input', 'responses.create: deployment ka naam, instructions, input') },
      { from: 2, to: 0, text: tr('output_text and the ID of the response', 'output_text aur response ki ID') },
      { from: 0, to: 2, text: tr('Next question with previous_response_id', 'Agla sawal previous_response_id ke saath'), repeat: true },
    ],
  },
  {
    id: 'chat-history',
    note: 'sdk-chat-client',
    kind: 'fan',
    title: tr('Who remembers the conversation?', 'Guftagu kaun yaad rakhta hai?'),
    caption: tr('The model itself never remembers. Either your app or the service keeps the history.', 'Model khud kabhi yaad nahi rakhta. History ya aap ki app rakhti hai ya service.'),
    source: { title: tr('Second question: “And how much is it?”', 'Doosra sawal: “Aur us ki qeemat?”'), tone: 'plain' },
    branches: [
      {
        title: 'Chat Completions API',
        text: tr('Stateless: the app remembers', 'Stateless: app yaad rakhti hai'),
        steps: [
          { title: tr('Your app keeps the list messages', 'App messages ki list rakhti hai') },
          { title: tr('Sends all messages again', 'Tamam messages dobara bhejti hai') },
          { title: tr('Appends the answer', 'Jawab shamil karti hai'), text: tr('with the role assistant', 'role assistant ke saath') },
        ],
      },
      {
        title: 'Responses API',
        text: tr('The service remembers', 'Service yaad rakhti hai'),
        steps: [
          { title: tr('Your app keeps one ID', 'App ek ID rakhti hai') },
          { title: tr('Sends only the new input', 'Sirf naya input bhejti hai'), text: 'previous_response_id' },
          { title: tr('Reads output_text', 'output_text parhti hai') },
        ],
      },
    ],
  },

  // ---- 2.4 Agents --------------------------------------------------------------------------------
  {
    id: 'agent-anatomy',
    note: 'agent-portal',
    kind: 'ring',
    title: tr('What an agent is made of', 'Agent kin cheezon se banta hai'),
    caption: tr(
      'Foundry saves these parts together under one name. The conversations are separate: one for each user session.',
      'Foundry in hisson ko ek naam ke neeche save karta hai. Conversations alag hoti hain: har user session ki ek.',
    ),
    center: { title: tr('Prompt agent', 'Prompt agent'), text: tr('name and version', 'naam aur version') },
    steps: [
      { title: 'Model', text: tr('Thinks and writes', 'Sochta aur likhta hai'), tone: 'plain' },
      { title: 'Instructions', text: tr('Role, scope, limits, when to use a tool', 'Role, daira, hadein, tool kab'), tone: 'plain' },
      { title: tr('Tools for knowledge', 'Ilm ke tools'), text: 'File search, web search', tone: 'plain' },
      { title: tr('Tools for actions', 'Kaam ke tools'), text: 'Code interpreter, functions, MCP', tone: 'plain' },
    ],
  },
  {
    id: 'function-calling',
    note: 'agent-client',
    kind: 'lanes',
    title: tr('Function calling: the agent asks, your app runs', 'Function calling: agent kehta hai, app chalati hai'),
    caption: tr(
      'The agent never opens your database. It only says which function it needs and with which values.',
      'Agent kabhi aap ka database nahi kholta. Woh sirf batata hai ke kaunsa function aur kin values ke saath chahiye.',
    ),
    actors: [tr('Agent', 'Agent'), tr('Your app', 'Aap ki app'), tr('Order system', 'Order system')],
    messages: [
      { from: 1, to: 0, text: tr('“Where is order 4711?”', '“Order 4711 kahan hai?”'), reply: false },
      { from: 0, to: 1, text: tr('Please run get_order(id=4711)', 'get_order(id=4711) chalayein'), reply: true },
      { from: 1, to: 2, text: tr('Your code reads the order', 'Aap ka code order parhta hai') },
      { from: 2, to: 1, text: 'status: shipped' },
      { from: 1, to: 0, text: tr('Result of the function', 'Function ka nateeja'), reply: false },
      { from: 0, to: 1, text: tr('“Your order is on its way.”', '“Aap ka order raaste mein hai.”'), reply: true },
    ],
  },

  // ---- 2.5 Text and speech -----------------------------------------------------------------------
  {
    id: 'text-app-gates',
    note: 'text-app',
    kind: 'ladder',
    title: tr('For each result in the list', 'List ke har result ke liye'),
    caption: tr(
      'One bad document does not stop the others. So the loop asks these questions for every item.',
      'Ek kharab document doosron ko nahi rokta. Is liye loop har item par ye sawal poochta hai.',
    ),
    hit: 'yes',
    rungs: [
      { ask: 'result.is_error?', then: { title: tr('Log the error and go on', 'Error log karein aur aage barhein'), text: tr('Do not read sentiment or entities', 'sentiment ya entities na parhein'), tone: 'bad' } },
      { ask: tr('Is the best score below 0.6?', 'Kya sab se acha score 0.6 se kam hai?'), then: { title: tr('Show it to a person', 'Insan ko dikhayein'), text: tr('Treat it as unclear', 'Isay ghair wazeh samjhein'), tone: 'warn' } },
    ],
    last: { title: tr('Read and save the properties', 'Properties parhein aur save karein'), text: tr('Label, score, entities', 'Label, score, entities'), tone: 'ok' },
  },
  {
    id: 'voice-ways',
    note: 'spoken-prompts',
    kind: 'fan',
    title: tr('Three ways to answer a voice', 'Awaaz ka jawab dene ke teen tareeqay'),
    caption: tr(
      'Is it live? Do you need a transcript or your own text model? Those two questions decide.',
      'Kya live hai? Kya transcript ya apna text model chahiye? Ye do sawal faisla karte hain.',
    ),
    source: { title: tr('Spoken question', 'Bola hua sawal'), tone: 'plain' },
    branches: [
      {
        title: tr('Chain with Azure Speech', 'Azure Speech ki chain'),
        text: tr('Most control, more delay', 'Sab se zyada control, zyada der'),
        steps: [{ title: 'Speech to text' }, { title: tr('Text model', 'Text model') }, { title: 'Text to speech' }],
      },
      {
        title: 'Audio chat model',
        text: tr('One recording, quick answer', 'Ek recording, jaldi jawab'),
        steps: [{ title: tr('Audio as base64', 'Audio base64 mein'), text: 'input_audio' }, { title: tr('One model hears and answers', 'Ek model sunta aur jawab deta hai') }],
      },
      {
        title: 'Realtime API',
        text: tr('Live conversation', 'Live guftagu'),
        steps: [{ title: tr('Audio streams both ways', 'Audio dono taraf stream') }, { title: tr('The user can interrupt', 'User beech mein bol sakta hai'), text: 'WebRTC, WebSocket, SIP' }],
      },
    ],
    targets: [{ title: tr('Spoken answer', 'Bola hua jawab'), tone: 'ok' }],
  },
  {
    id: 'speech-events',
    note: 'speech-app',
    kind: 'lanes',
    title: tr('Events of continuous recognition', 'Continuous recognition ke events'),
    caption: tr(
      'recognizing brings text that can still change. recognized brings the final text of a phrase.',
      'recognizing ka text abhi badal sakta hai. recognized jumlay ka aakhri text deta hai.',
    ),
    actors: [tr('Your app', 'Aap ki app'), 'Azure Speech'],
    messages: [
      { from: 0, to: 1, text: 'start_continuous_recognition_async()' },
      { from: 1, to: 0, text: 'recognizing: “I want”' },
      { from: 1, to: 0, text: 'recognizing: “I want to go to”' },
      { from: 1, to: 0, text: 'recognized: “I want to go to Lahore.”' },
      { from: 0, to: 0, text: tr('The app must wait here, or it ends at once', 'App ko yahan rukna hai, warna foran khatam ho jati hai') },
      { from: 0, to: 1, text: 'stop_continuous_recognition_async()' },
      { from: 1, to: 0, text: 'session_stopped' },
    ],
  },

  // ---- 2.6 Vision --------------------------------------------------------------------------------
  {
    id: 'image-message',
    note: 'visual-input',
    kind: 'fan',
    title: tr('One message, two parts', 'Ek message, do hissay'),
    caption: tr(
      'The names of the parts depend on the API. The exam likes to mix them up.',
      'Hisson ke naam API par munhasir hain. Exam inhein mila kar dhoka deta hai.',
    ),
    source: { title: 'User message', tone: 'plain' },
    branches: [
      {
        title: tr('Text part', 'Text ka hissa'),
        text: tr('“What is broken here?”', '“Yahan kya toota hua hai?”'),
        steps: [
          { title: 'input_text', text: 'Responses API' },
          { title: 'text', text: 'Chat Completions API' },
        ],
      },
      {
        title: tr('Image part', 'Image ka hissa'),
        text: tr('Public URL or data URL with base64', 'Public URL ya base64 wala data URL'),
        steps: [
          { title: 'input_image', text: 'Responses API' },
          { title: 'image_url', text: 'Chat Completions API' },
        ],
      },
    ],
    targets: [{ title: 'Multimodal model', text: tr('detail: low or high', 'detail: low ya high') }, { title: tr('Answer as text', 'Text mein jawab'), tone: 'ok' }],
  },
  {
    id: 'vision-picker',
    note: 'vision-app',
    kind: 'ladder',
    title: tr('Which building block for pictures?', 'Tasveeron ke liye kaunsa hissa?'),
    caption: tr(
      'Image Analysis 4.0 retires on 25 September 2028. Know its features for the exam, and use a multimodal model for new projects.',
      'Image Analysis 4.0 25 September 2028 ko retire hota hai. Exam ke liye features yaad rakhein, naye projects mein multimodal model lein.',
    ),
    hit: 'yes',
    rungs: [
      { ask: tr('Should a new picture appear?', 'Kya nayi tasveer chahiye?'), then: { title: 'Image model', text: 'images.generate' } },
      { ask: tr('Should a part of a picture change?', 'Kya tasveer ka ek hissa badalna hai?'), then: { title: 'Image model', text: tr('images.edit with a mask', 'images.edit, mask ke saath') } },
      { ask: tr('Open question or reasoning about a photo?', 'Photo par khula sawal ya soch?'), then: { title: 'Multimodal model' } },
    ],
    last: { title: 'Image Analysis', text: tr('Fixed tags, boxes, scores, text with position', 'Muqarrar tags, boxes, scores, jagah ke saath text') },
  },

  // ---- 2.7 Content Understanding -----------------------------------------------------------------
  {
    id: 'cu-map',
    note: 'cu-audio-video',
    kind: 'fan',
    title: tr('Four kinds of files, one way', 'Chaar qism ki files, ek raasta'),
    caption: tr(
      'Content Understanding first reads the content, then fills the fields that you described.',
      'Content Understanding pehle content parhta hai, phir aap ki batayi hui fields bharta hai.',
    ),
    branches: [
      { title: 'Documents', steps: [{ title: tr('Text, layout, tables', 'Text, layout, tables') }] },
      { title: 'Images', steps: [{ title: tr('What is visible', 'Jo nazar aata hai') }] },
      { title: 'Audio', steps: [{ title: tr('Transcript, speakers', 'Transcript, speakers') }] },
      { title: 'Video', steps: [{ title: tr('Transcript, key frames, segments', 'Transcript, key frames, segments') }] },
    ],
    targets: [
      { title: 'Analyzer', text: tr('Prebuilt, or custom with your field schema', 'Prebuilt, ya aap ke field schema wala custom'), tone: 'warn' },
      { title: 'Markdown + fields', text: tr('Markdown for search and RAG, fields for your database', 'Markdown talash aur RAG ke liye, fields database ke liye'), tone: 'ok' },
    ],
  },
  {
    id: 'cu-methods',
    note: 'cu-documents',
    kind: 'fan',
    title: 'extract, generate, classify',
    caption: tr(
      'Copy it, write it or choose it. Only extract returns the value exactly as printed, and only for documents.',
      'Copy karein, likhein ya chunein. Sirf extract value ko bilkul waise deta hai jaise chhapi hai, aur sirf documents ke liye.',
    ),
    source: { title: tr('Letter from a customer', 'Customer ka khat'), text: tr('“Contract 88-12. The heating is broken again …”', '“Contract 88-12. The heating is broken again …”'), tone: 'plain' },
    branches: [
      { title: 'extract', text: tr('Copies the value', 'Value copy karta hai'), steps: [{ title: 'ContractNumber', text: '88-12' }] },
      { title: 'generate', text: tr('Writes something new', 'Kuch naya likhta hai'), steps: [{ title: 'Summary', text: tr('Heating failed again, customer wants a repair', 'Heating phir kharab, customer ko marammat chahiye') }] },
      { title: 'classify', text: tr('Picks from your list', 'Aap ki list se chunta hai'), steps: [{ title: 'Type', text: 'complaint (complaint | question | praise)' }] },
    ],
  },
  {
    id: 'image-analyzer-picker',
    note: 'cu-images',
    kind: 'ladder',
    title: tr('Is an image analyzer the right choice?', 'Kya image analyzer sahi intikhab hai?'),
    caption: tr(
      'An image analyzer describes what is visible. For the text in a picture it is the wrong tool.',
      'Image analyzer batata hai ke kya nazar aata hai. Tasveer ke text ke liye ye ghalat tool hai.',
    ),
    hit: 'yes',
    rungs: [
      { ask: tr('Is the goal the text in the picture?', 'Kya maqsad tasveer ka text hai?'), then: { title: 'Document analyzer', text: tr('For example a photographed letter', 'Misaal: khat ki photo') } },
      { ask: tr('Does a person ask free questions?', 'Kya koi insan khulay sawal poochta hai?'), then: { title: 'Multimodal chat model' } },
      { ask: tr('Only fixed tags and boxes for millions of pictures?', 'Sirf muqarrar tags aur boxes, laakhon tasveeron ke liye?'), then: { title: 'Image Analysis' } },
    ],
    last: { title: 'Image analyzer', text: tr('The same business fields for every picture', 'Har tasveer ke liye wohi business fields'), tone: 'ok' },
  },
  {
    id: 'cu-lanes',
    note: 'cu-app',
    kind: 'lanes',
    title: tr('POST once, GET until it is done', 'POST ek dafa, GET jab tak mukammal na ho'),
    caption: tr(
      '202 does not mean finished. It means: the work has started, look here for the result.',
      '202 ka matlab mukammal nahi. Matlab hai: kaam shuru ho gaya, nateeja yahan dekhein.',
    ),
    actors: [tr('Your app', 'Aap ki app'), 'Content Understanding'],
    messages: [
      { from: 0, to: 1, text: tr('POST …/analyzers/{analyzer}:analyze with the file URL', 'POST …/analyzers/{analyzer}:analyze, file URL ke saath') },
      { from: 1, to: 0, text: tr('202 Accepted + header Operation-Location', '202 Accepted + header Operation-Location') },
      { from: 0, to: 1, text: tr('GET that address', 'GET us address par') },
      { from: 1, to: 0, text: 'status: Running' },
      { from: 0, to: 0, text: tr('Wait a moment, then GET again', 'Thora rukein, phir dobara GET'), repeat: true },
      { from: 1, to: 0, text: tr('status: Succeeded, contents with markdown and fields', 'status: Succeeded, contents mein markdown aur fields') },
      { from: 0, to: 0, text: tr('Check the confidence, then save or review', 'Confidence dekhein, phir save ya review') },
    ],
  },
];
