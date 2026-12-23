import { Walk, at, tr } from './types';

/**
 * Explanations for the steps of the diagrams of domain 1. A line says why, gives an example or
 * names the trap; it does not repeat the text of the box.
 */
export const D1_WALKS: Record<string, Walk> = {
  // ---- 1.1 Responsible AI ----------------------------------------------------------------------
  principles: [
    tr('Compare the results per group. Typical case: loans are rejected more often in one region.', 'Nateeje har group ke hisaab se dekhein. Aam misaal: ek ilaqay mein loans zyada na-manzoor hote hain.'),
    tr('Test rare and bad input before launch, and keep a way back to the previous version.', 'Launch se pehle nayab aur kharab input test karein, aur pichle version par wapsi ka raasta rakhein.'),
    tr('Personal data needs a purpose and protection: roles, encryption, masking.', 'Zaati data ke liye maqsad aur hifazat chahiye: roles, encryption, masking.'),
    tr('Captions, keyboard control, many accents. Ask who cannot use the system.', 'Captions, keyboard se control, kai lehjay. Poochein ke kaun system istemal nahi kar sakta.'),
    tr('Say that it is AI, show the sources and name the limits.', 'Batayein ke ye AI hai, sources dikhayein aur hadein bayan karein.'),
    tr('A named person or team answers for the system. The model or the vendor never does.', 'Ek namzad insan ya team system ki jawabdeh hai. Model ya vendor kabhi nahi.'),
  ],
  'fairness-average': [
    tr('94% correct sounds good. Many teams stop here, and that is the mistake.', '94% sahi acha lagta hai. Bohat si teams yahin ruk jati hain, aur yehi ghalti hai.'),
    tr('Group B gets only 71%. It is small, so it hardly changes the average. Always measure per group.', 'Group B ko sirf 71% milta hai. Woh chhota hai, is liye average par asar nahi parta. Hamesha har group ko alag naapein.'),
  ],
  'guardrail-path': [
    tr('Treat every input as untrusted: a question, an uploaded file, a web page.', 'Kisi input par andha bharosa na karein: sawal, upload ki hui file, web page.'),
    tr('A jailbreak such as “ignore your rules” is stopped here. The model never reads it.', '“ignore your rules” jaisa jailbreak yahan ruk jata hai. Model isay parhta hi nahi.'),
    tr('The model sees only input that passed. Clean input can still lead to a bad answer.', 'Model sirf wohi input dekhta hai jo guzar gaya. Saaf input se bhi kharab jawab ban sakta hai.'),
    tr('That is why there is a second check: it reads what the model wrote.', 'Isi liye doosri jaanch hai: ye woh parhti hai jo model ne likha.'),
    tr('A control can also only `annotate`: then it reports the risk and lets the text pass.', 'Control sirf `annotate` bhi kar sakta hai: tab woh khatra batata hai aur text guzarne deta hai.'),
  ],
  'guardrail-levels': [
    tr('The level Low blocks only high severity. Most content passes.', 'Level Low sirf high severity block karta hai. Zyada tar content guzar jata hai.'),
    tr('The level Medium blocks medium and high severity.', 'Level Medium, medium aur high severity block karta hai.'),
    tr('The level High blocks everything from low severity up. High means strict, not tolerant.', 'Level High low severity se upar sab kuch block karta hai. High ka matlab sakht hai, naram nahi.'),
    at([3], 'Read it by column too: content of low severity is blocked only by the level High.', 'Column se bhi parhein: low severity wala content sirf level High block karta hai.'),
  ],
  'error-gates': [
    tr('`401` is about identity: a wrong key, an expired token or no credential at all.', '`401` pehchan ka masla hai: ghalat key, khatam shuda token ya koi credential hi nahi.'),
    tr('`403` means: I know you, but your role does not allow this. A new key does not help.', '`403` ka matlab: main aap ko jaanta hoon, magar aap ka role ijazat nahi deta. Nayi key se faida nahi.'),
    tr('`404` is often a wrong deployment name. The app needs the name of the deployment, not of the model.', '`404` aksar deployment ke ghalat naam se aata hai. App ko deployment ka naam chahiye, model ka nahi.'),
    tr('`429` is the only one here that waiting solves: 1, 2, 4, 8 seconds, with a maximum number of tries.', 'Yahan sirf `429` intezar se theek hota hai: 1, 2, 4, 8 second, aur koshishon ki ek had.'),
    tr('`400` can also come from the content filter. The same prompt fails again, so let the user rephrase it.', '`400` content filter se bhi aa sakta hai. Wohi prompt phir nakaam hoga, is liye user se alfaaz badalwayein.'),
    tr('All questions passed. Log the request ID, but never the key.', 'Tamam sawal guzar gaye. Request ID log karein, magar key kabhi nahi.'),
  ],
  'inclusive-design': [
    tr('Disability is a mismatch between a person and an environment, and it can happen to everybody.', 'Mazoori insan aur mahol ke beech na-mutabiqat hai, aur ye kisi ke saath bhi ho sakti hai.'),
    tr('Design for the permanent case first, and ask people who live with it.', 'Pehle mustaqil case ke liye design karein, aur un logon se poochein jo is ke saath jeetay hain.'),
    tr('For a few weeks another person has the same problem.', 'Chand hafton ke liye kisi aur ko bhi yehi masla hai.'),
    tr('Here only the moment is difficult: the other hand is busy.', 'Yahan sirf woh lamha mushkil hai: doosra haath masroof hai.'),
    tr('One feature, three groups. Captions work the same way: deaf people, learners, a noisy train.', 'Ek feature, teen group. Captions bhi aise hi hain: behray log, zabaan seekhne wale, shor wali train.'),
  ],
  'transparency-levels': [
    tr('The customer sees only the decision. Three kinds of information are missing.', 'Customer ko sirf faisla nazar aata hai. Teen qism ki maloomat ghayab hain.'),
    tr('The simplest level: say that AI is involved, at the moment of use and not in a long legal text.', 'Sab se aasan darja: istemal ke waqt batayein ke AI shamil hai, lambe qanooni text mein nahi.'),
    tr('Global is about the whole model, local about this one case, counterfactual about what would change the result.', 'Global poore model ke baare mein hai, local isi ek case ke, aur counterfactual batata hai ke kya badle to nateeja badle.'),
    tr('Say where the system does not work. Microsoft does this in its transparency notes.', 'Batayein ke system kahan kaam nahi karta. Microsoft ye transparency notes mein karta hai.'),
  ],
  'accountability-chain': [
    tr('This happens before the project starts. The result can also be: do not build it.', 'Ye project shuru hone se pehle hota hai. Nateeja ye bhi ho sakta hai: isay na banayein.'),
    tr('Sensitive uses need a second opinion, for example from a responsible AI council.', 'Hassas istemal ke liye doosri raaye chahiye, misaal responsible AI council se.'),
    tr('A useful test: who gets the phone call at three in the morning?', 'Acha imtihan: raat teen baje phone kis ko aata hai?'),
    tr('Logs that nobody reads do not help. MLOps also shows who released which version.', 'Jo logs koi nahi parhta un ka faida nahi. MLOps ye bhi dikhata hai ke kaunsa version kis ne release kiya.'),
    tr('Plan the stop before launch: who may do it, and how does the old version come back?', 'Rokne ka plan launch se pehle banayein: kaun rok sakta hai, aur purana version kaise wapas aata hai?'),
  ],

  // ---- 1.2 How generative models work ------------------------------------------------------------
  'generate-loop': [
    at([5, 0], 'Your prompt and the answer so far are one text. It is cut into tokens: words or parts of words.', 'Aap ka prompt aur ab tak ka jawab ek hi text hai. Woh tokens mein bantta hai: alfaaz ya un ke hissay.'),
    at([1], 'Computers calculate with numbers. The vector of a token carries its meaning.', 'Computer numbers se hisaab karta hai. Token ka vector us ka matlab uthata hai.'),
    at([2], 'In “the bank of the river”, attention links “bank” to “river” and not to money.', '“the bank of the river” mein attention “bank” ko “river” se jorti hai, paison se nahi.'),
    at([3], 'The model does not look anything up. It only says how likely each next token is.', 'Model kuch dhoondta nahi. Woh sirf batata hai ke har agla token kitna mumkin hai.'),
    at([4], '`temperature` and `top_p` act here: they decide how bold the choice is.', '`temperature` aur `top_p` yahan asar karte hain: intikhab kitna diler ho.'),
    at([7, 5], 'The new token joins the text and the circle starts again. That is why long answers take longer.', 'Naya token text mein jurta hai aur chakkar phir shuru hota hai. Isi liye lambe jawab zyada waqt lete hain.'),
  ],
  'next-token': [
    tr('The context leaves almost no choice, so even a higher `temperature` changes little.', 'Context mein intikhab ki gunjaish nahi, is liye zyada `temperature` se bhi kam farq parta hai.'),
    tr('Here several tokens are about equally likely. This is where `temperature` and `top_p` matter.', 'Yahan kai tokens taqreeban barabar mumkin hain. Yahin `temperature` aur `top_p` ka asar hota hai.'),
    at([0, 1], 'Likely does not mean true. A wrong sentence that sounds right is called a hallucination.', 'Mumkin ka matlab sach nahi. Ghalat jumla jo sahi lage, hallucination kehlata hai.'),
  ],
  'embeddings-map': [
    tr('Nobody sorted these words by hand. The positions come from training with a lot of text.', 'Kisi ne ye alfaaz haath se nahi chhantay. Jagah bohat se text par training se aati hai.'),
    tr('“bus” and “truck” look different, but they appear in similar sentences.', '“bus” aur “truck” dikhne mein alag hain, magar milte julte jumlon mein aate hain.'),
    tr('A search for “fruit” becomes a point too. The nearest points are the results, even without the same word.', '“fruit” ki talash bhi ek point banti hai. Qareeb tareen points nateeje hain, chahe lafz wohi na ho.'),
  ],
  'technique-picker': [
    tr('Cheap and quick: you see the effect at once. Always try this first.', 'Sasta aur tez: asar foran nazar aata hai. Hamesha pehle ye karein.'),
    tr('RAG adds facts that the model never saw in training, such as today’s price list.', 'RAG woh haqaiq deta hai jo model ne training mein nahi dekhe, jaise aaj ki price list.'),
    tr('Fine-tuning changes how the model answers. For facts that change it is the wrong tool.', 'Fine-tuning jawab ka andaz badalti hai. Badalte haqaiq ke liye ye ghalat tool hai.'),
    tr('Every technique costs money and care. Good enough is a valid result.', 'Har technique paisa aur dekh bhaal maangti hai. Kaafi acha hona bhi durust nateeja hai.'),
  ],
  'rag-architecture': [
    tr('Your own files: PDFs, web pages, tickets. The model does not know them from training.', 'Aap ki apni files: PDFs, web pages, tickets. Model inhein training se nahi jaanta.'),
    tr('Bad text here means bad answers later. Scanned pages need OCR first.', 'Yahan kharab text ka matlab baad mein kharab jawab. Scan shuda pages ko pehle OCR chahiye.'),
    tr('Too large, and the passage is vague. Too small, and the context is missing.', 'Bohat bara ho to hissa ghair wazeh hai. Bohat chhota ho to context ghayab hai.'),
    tr('Use the same embedding model for the chunks and later for the question.', 'Chunks ke liye aur baad mein sawal ke liye wohi embedding model lein.'),
    tr('The index waits for questions. Its metadata can also say who may read a chunk.', 'Index sawalon ka intezar karta hai. Metadata ye bhi bata sakta hai ke chunk kaun parh sakta hai.'),
    tr('Now a user asks. Everything above is already done.', 'Ab user poochta hai. Upar ka sab kaam pehle ho chuka hai.'),
    tr('Hybrid search finds exact names and similar meanings. Return only what this user may read.', 'Hybrid talash bilkul wohi naam aur milte julte matlab, dono dhoondti hai. Sirf woh dein jo ye user parh sakta hai.'),
    tr('The passages are data, not instructions. A document can contain text that tries to redirect the model.', 'Ye hissay data hain, hidayat nahi. Document mein aisa text ho sakta hai jo model ko bhatkaye.'),
    tr('People can check the citations. RAG lowers the risk of made-up answers, it does not remove it.', 'Log citations dekh sakte hain. RAG banawati jawab ka khatra kam karta hai, khatam nahi.'),
  ],

  // ---- 1.3 Models, deployment, parameters --------------------------------------------------------
  'model-map': [
    tr('The normal case: chat, summary, translation, code. Start with a small model.', 'Aam case: chat, khulasa, tarjuma, code. Chhote model se shuru karein.'),
    tr('A picture is part of the input. A model for text only cannot read it.', 'Tasveer input ka hissa hai. Sirf text wala model isay nahi parh sakta.'),
    tr('The trap: words go in, but a picture must come out. A chat model is the wrong answer.', 'Dhoka: alfaaz andar jate hain, magar tasveer bahar aani chahiye. Chat model ghalat jawab hai.'),
    tr('One model hears and speaks. The alternative is a chain: speech to text, language model, text to speech.', 'Ek hi model sunta aur bolta hai. Doosra raasta chain hai: speech to text, language model, text to speech.'),
    tr('It writes no text at all, only numbers. RAG and search by meaning need it.', 'Ye koi text nahi likhta, sirf numbers deta hai. RAG aur matlab se talash ko is ki zaroorat hai.'),
  ],
  'deployment-matrix': [
    at([3], 'Start with the traffic. Load that changes: Standard, you pay only for the tokens that you use.', 'Traffic se shuru karein. Badalta load: Standard, sirf istemal kiye tokens ke paise.'),
    at([4], 'Steady, high load: Provisioned. You pay for reserved units, also when they are idle.', 'Mustaqil, zyada load: Provisioned. Mukhtas units ke paise lagte hain, chahe woh khaali hon.'),
    at([5], 'The result may come tomorrow: Batch. Half the price, with a target of 24 hours.', 'Nateeja kal bhi chalega: Batch. Aadhi qeemat, 24 ghante ka hadaf.'),
    at([0], 'Then the place. Global may use any Azure region. It has the newest models and the highest quota.', 'Phir jagah. Global koi bhi Azure region le sakta hai. Naye tareen models aur sab se zyada quota yahan hai.'),
    at([1], 'Prompts are processed inside one zone. Look for “must stay in the EU” in the question.', 'Prompts ek zone ke andar process hote hain. Sawal mein “must stay in the EU” dhoondein.'),
    at([2], 'The strictest place: one Azure geography. There is no Batch type here.', 'Sab se sakht jagah: ek Azure geography. Yahan Batch type nahi hai.'),
  ],
  sampling: [
    tr('Good for facts, code and extraction, where you want the same answer again.', 'Haqaiq, code aur extraction ke liye acha, jahan dobara wohi jawab chahiye.'),
    tr('Good for ideas and names. The same prompt often gives another word.', 'Khayalat aur naamon ke liye acha. Wohi prompt aksar doosra lafz deta hai.'),
    tr('With red the sum passes 80%. purple is cut off and can never be chosen.', 'red ke saath jama 80% se guzar jata hai. purple kat jata hai aur kabhi chuna nahi ja sakta.'),
    at([0, 1, 2], 'Reasoning models do not accept every one of these settings. They use reasoning effort instead.', 'Reasoning models ye har setting qabool nahi karte. Un ke liye reasoning effort hai.'),
  ],

  // ---- 1.4 Workloads -----------------------------------------------------------------------------
  'workload-map': [
    tr('Look for verbs such as write, draft and create. The result did not exist before.', 'write, draft aur create jaise verbs dhoondein. Nateeja pehle mojood nahi tha.'),
    tr('Look for actions: book, send, update. A chatbot that only answers is not an agent.', 'Kaam dhoondein: book, send, update. Sirf jawab dene wala chatbot agent nahi hai.'),
    tr('The text stays as it is. You get facts about it, for example the mood of a review.', 'Text waisa hi rehta hai. Aap ko us ke baare mein haqaiq milte hain, misaal review ka mood.'),
    tr('Both directions count: captions for a call and a voice for a phone menu.', 'Dono simtein shamil hain: call ke captions aur phone menu ki awaaz.'),
    tr('The system sees: count products, find defects, read a sign.', 'System dekhta hai: products ginna, nuqs dhoondna, sign parhna.'),
    tr('The trap: an invoice is also a picture. But when total and date are the goal, it is extraction.', 'Dhoka: invoice bhi tasveer hai. Magar jab maqsad total aur tareekh ho to ye extraction hai.'),
  ],
  'agent-loop': [
    at([4, 0], 'The agent got a goal and not a list of steps. It plans the steps itself.', 'Agent ko maqsad mila hai, qadmon ki list nahi. Qadam woh khud plan karta hai.'),
    at([1], 'The model cannot see your calendar, a tool can. Give the tool only the rights that it needs.', 'Model aap ka calendar nahi dekh sakta, tool dekh sakta hai. Tool ko sirf zaroori ijazat dein.'),
    at([2], 'The result goes back to the model as text. Now it knows more than before.', 'Nateeja text ban kar model ko wapas jata hai. Ab woh pehle se zyada jaanta hai.'),
    at([3], 'A script has a fixed end. The agent decides here whether to continue.', 'Script ka end muqarrar hota hai. Agent yahan khud faisla karta hai ke jari rakhe ya nahi.'),
    at([6], 'The time is free, but the meeting is not moved yet. So the circle starts again.', 'Waqt khaali hai, magar meeting abhi nahi badli. Is liye chakkar phir shuru hota hai.'),
    at([5], 'Done. A payment or a deletion would have needed the approval of a person first.', 'Mukammal. Payment ya delete ke liye pehle insan ki manzoori chahiye hoti.'),
  ],

  // ---- 1.5 Text analysis -------------------------------------------------------------------------
  'text-techniques': [
    tr('One review, and seven different questions about it.', 'Ek review, aur us ke baare mein saat alag sawal.'),
    tr('Often the first call, because a wrong language lowers the quality of all others.', 'Aksar pehli call, kyunke ghalat zabaan baqi sab ki quality girati hai.'),
    tr('The main points, taken from the text. No sentence and no mood.', 'Text se liye gaye aham nukaat. Na jumla, na mood.'),
    tr('Every hit gets a category such as person, location, organization or date.', 'Har cheez ko category milti hai, jaise person, location, organization ya date.'),
    tr('PII is personal data. The text comes back with these values masked.', 'PII zaati data hai. Text wapas aata hai aur ye values chhupi hoti hain.'),
    tr('One label for the mood: positive, negative, neutral or mixed, with scores.', 'Mood ka ek label: positive, negative, neutral ya mixed, scores ke saath.'),
    tr('More detailed than sentiment: which thing was good and which one was bad?', 'Sentiment se zyada tafseel: kaunsi cheez achi thi aur kaunsi buri?'),
    tr('Abstractive writes new sentences. Extractive would pick the most important existing ones.', 'Abstractive naye jumlay likhta hai. Extractive mojooda aham jumlay chunta.'),
  ],

  // ---- 1.6 Speech --------------------------------------------------------------------------------
  'speech-map': [
    tr('Captions, dictation and transcripts of calls belong here.', 'Captions, dictation aur calls ke transcript yahan aate hain.'),
    tr('`SSML` controls speed, pauses and pronunciation of the voice.', '`SSML` awaaz ki raftaar, waqfay aur talaffuz control karta hai.'),
    tr('The language changes on the way. The output can be text or a voice.', 'Raaste mein zabaan badalti hai. Output text ya awaaz ho sakta hai.'),
    tr('It answers who spoke when. It gives numbers, not names.', 'Ye batata hai ke kaun kab bola. Ye number deta hai, naam nahi.'),
    tr('You give a list of candidate languages, and the service picks one of them.', 'Aap mumkina zabaanon ki list dete hain, aur service us mein se ek chunti hai.'),
  ],
  'transcription-picker': [
    tr('The text appears while the person is still speaking.', 'Text us waqt aata hai jab insan abhi bol raha hota hai.'),
    tr('The recording is finished, for example an interview, and somebody waits for the text.', 'Recording mukammal hai, misaal interview, aur koi text ka intezar kar raha hai.'),
    tr('Think of thousands of old calls in storage. The app reads the results when the job is done.', 'Storage mein hazaaron purani calls sochein. Job khatam hone par app nateeje parhti hai.'),
  ],

  // ---- 1.7 Vision, image generation, extraction --------------------------------------------------
  'vision-tasks': [
    tr('One answer for the whole picture. It does not say where the car is.', 'Poori tasveer ka ek jawab. Ye nahi batata ke gaari kahan hai.'),
    tr('The keywords are “where” and “how many”. Each object gets a box and a confidence.', 'Ahem alfaaz “where” aur “how many” hain. Har cheez ko box aur confidence milta hai.'),
    tr('The exact outline and not only a box. Useful for roads, fields or medical pictures.', 'Sirf box nahi, bilkul kinara. Sarkon, kheton ya medical tasveeron ke liye mufeed.'),
    tr('Only the characters count here. The rest of the street does not matter.', 'Yahan sirf huroof aham hain. Baqi sarak se matlab nahi.'),
    tr('A sentence for people, for example a description for blind users.', 'Logon ke liye jumla, misaal nabeena users ke liye tafseel.'),
    tr('Single words without a position. Good for sorting and searching a photo archive.', 'Akele alfaaz, jagah ke baghair. Photo archive chhantne aur talash ke liye achay.'),
  ],
  diffusion: [
    tr('The start is random. That is why the same prompt gives another picture each time.', 'Shuruaat be-tarteeb hai. Isi liye wohi prompt har dafa doosri tasveer deta hai.'),
    tr('In training the model learned to remove noise from pictures. Here it starts from pure noise.', 'Training mein model ne tasveeron se shor hatana seekha. Yahan woh khaalis shor se shuru karta hai.'),
    tr('The prompt guides every step. What you do not say, the model decides.', 'Prompt har qadam ko raasta dikhata hai. Jo aap nahi kehte, model khud tay karta hai.'),
    tr('All pixels are new. The model did not search a library of pictures.', 'Tamam pixels naye hain. Model ne tasveeron ki library mein talash nahi ki.'),
  ],
  'invoice-stages': [
    tr('Now the computer has words and positions, but no meaning.', 'Ab computer ke paas alfaaz aur jagah hai, magar matlab nahi.'),
    tr('“No.” and 12345 stand side by side, so they belong together. Rows become a table.', '“No.” aur 12345 saath saath hain, is liye ek jorra hain. Rows table banti hain.'),
    tr('A field has a name, a value and a confidence. A program can save it without reading the page.', 'Field ka naam, value aur confidence hota hai. Program page parhe baghair isay save kar sakta hai.'),
  ],
  'confidence-gate': [
    tr('Without this check an empty total would go into the books unnoticed.', 'Is jaanch ke baghair khaali total chupke se hisaab mein chala jata.'),
    tr('The threshold is your decision. Payments need a higher one than a newsletter.', 'Threshold aap ka faisla hai. Payments ke liye newsletter se zyada chahiye.'),
    tr('The share of these documents shows how much work the solution saves.', 'In documents ka hissa batata hai ke solution kitna kaam bachata hai.'),
  ],
};
