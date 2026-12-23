import { Walk, at, tr } from './types';

/** Explanations for the steps of the diagrams of domain 2. */
export const D2_WALKS: Record<string, Walk> = {
  // ---- 2.1 Prompts -------------------------------------------------------------------------------
  'prompt-anatomy': [
    tr('The role sets tone and point of view. It stays the same for all reviews.', 'Role lehja aur nazariya tay karta hai. Tamam reviews ke liye wohi rehta hai.'),
    tr('Say also what to do when something is missing. Otherwise the model guesses.', 'Ye bhi batayein ke kuch ghayab ho to kya karna hai. Warna model andaza lagata hai.'),
    tr('A fixed form is easy to read, and a program can use it.', 'Muqarrar shakal parhna aasan hai, aur program bhi isay istemal kar sakta hai.'),
    at([3, 4], 'A pair of input and ideal output. With examples it is few-shot, without them zero-shot.', 'Input aur behtareen output ka jorra. Misaalon ke saath few-shot, un ke baghair zero-shot.'),
    at([5], 'The task belongs to this one request, so it stands in the user message.', 'Kaam isi ek request ka hai, is liye user message mein hai.'),
    at([6], 'The marks separate instructions from data. Orders inside the review must not be followed.', 'Nishaan hidayat ko data se alag karte hain. Review ke andar likhe hukm par amal nahi hona chahiye.'),
    at([7], 'A cue starts the answer. The model simply continues after “Summary:”.', 'Cue jawab shuru kar deta hai. Model “Summary:” ke baad bas aage likhta hai.'),
  ],
  'prompt-loop': [
    at([4, 0], 'The first version is only a start. Do not try to make it perfect.', 'Pehla version sirf shuruaat hai. Isay mukammal banane ki koshish na karein.'),
    at([1], 'The hard cases teach the most: empty input, another language, an attack.', 'Mushkil cases sab se zyada sikhate hain: khaali input, doosri zabaan, hamla.'),
    at([2], 'One wrong answer can be chance. The same mistake five times is a pattern.', 'Ek ghalat jawab ittefaq ho sakta hai. Wohi ghalti paanch dafa pattern hai.'),
    at([3], 'Save the old version first, so that you can go back.', 'Pehle purana version save karein, taake wapas ja sakein.'),
    at([6], 'The same cases make versions comparable. A new model version needs this test too.', 'Wohi cases versions ka muqabla mumkin banate hain. Naye model version ko bhi ye test chahiye.'),
  ],

  // ---- 2.2 Portal --------------------------------------------------------------------------------
  'azure-levels': [
    tr('The outermost box. Microsoft Entra ID manages the users here.', 'Sab se bahar wala dabba. Yahan Microsoft Entra ID users sambhalta hai.'),
    tr('The bill arrives here. Model quota, in tokens per minute, is counted here too.', 'Bill yahan aata hai. Model quota, tokens per minute mein, bhi yahin gina jata hai.'),
    tr('Things that live and die together: delete the group, and everything in it is gone.', 'Jo cheezein saath jeeti marti hain: group delete karein to andar ka sab khatam.'),
    tr('Here you deploy models and choose the region. Several projects can share it.', 'Yahan models deploy hote hain aur region chuna jata hai. Kai projects isay share kar sakte hain.'),
    tr('This is where you work. The app needs the project endpoint and the deployment name.', 'Aap yahan kaam karte hain. App ko project endpoint aur deployment ka naam chahiye.'),
  ],
  'roles-matrix': [
    tr('For end users: they talk to finished agents and nothing more.', 'End users ke liye: tayyar agents se baat, is se zyada kuch nahi.'),
    tr('The normal role for developers. They build and test, but somebody else deploys the models.', 'Developers ka aam role. Woh banate aur test karte hain, magar models koi aur deploy karta hai.'),
    tr('Leads a project: publishes agents and gives others the role Foundry User.', 'Project ka leader: agents publish karta hai aur doosron ko Foundry User role deta hai.'),
    tr('The trap: this role manages models, but it cannot build agents or talk to them.', 'Dhoka: ye role models manage karta hai, magar agents na bana sakta hai na un se baat kar sakta hai.'),
    tr('Can do almost everything. Give it to few people: least privilege.', 'Taqreeban sab kar sakta hai. Kam logon ko dein: least privilege.'),
    at([8], 'Read it by column too: only the two Owner roles manage models.', 'Column se bhi parhein: sirf do Owner roles models manage karte hain.'),
  ],

  // ---- 2.3 Chat client ---------------------------------------------------------------------------
  'chat-lanes': [
    tr('The credential tries several sources: environment, managed identity, `az login`.', 'Credential kai jagah dekhta hai: environment, managed identity, `az login`.'),
    tr('A token expires and the audit log shows who used it. That makes it safer than a key.', 'Token khatam ho jata hai aur audit log batata hai ke kis ne istemal kiya. Is liye key se mehfooz hai.'),
    tr('`model` takes the name of your deployment. `instructions` is the system message.', '`model` mein aap ke deployment ka naam aata hai. `instructions` system message hai.'),
    tr('Read the text from `output_text`. Keep the ID, you need it for the next turn.', 'Text `output_text` se parhein. ID rakhein, agle turn mein chahiye.'),
    tr('The service finds the earlier turns by the ID. Your app sends only the new question.', 'Service ID se pichle turns dhoond leti hai. App sirf naya sawal bhejti hai.'),
  ],
  'chat-history': [
    tr('“it” makes sense only together with the first question. Somebody must remember that one.', '“us ki” ka matlab sirf pehle sawal ke saath banta hai. Kisi ko woh yaad rakhna hai.'),
    tr('The list grows with every turn, and so do the tokens. Forget to append an answer and the model does not know it.', 'List har turn mein barhti hai, aur tokens bhi. Jawab shamil karna bhool gaye to model ko pata nahi.'),
    tr('Less code in your app. The earlier turns still count as input tokens.', 'App mein kam code. Pichle turns phir bhi input tokens mein ginay jate hain.'),
  ],

  // ---- 2.4 Agents --------------------------------------------------------------------------------
  'agent-anatomy': [
    at([4], 'A saved combination. Your client needs only the name and not the parts.', 'Ek mehfooz majmua. Client ko sirf naam chahiye, hissay nahi.'),
    at([0], 'You can replace the model, and the client does not notice it.', 'Aap model badal sakte hain, aur client ko pata nahi chalta.'),
    at([1], 'A clear order helps: who you are, what you do, what you never do, when to use which tool.', 'Wazeh tarteeb madad deti hai: aap kaun hain, kya karte hain, kya kabhi nahi, kaunsa tool kab.'),
    at([2], 'File search keeps your files as chunks in a vector store and answers with citations.', 'File search aap ki files ko chunks ki shakal mein vector store mein rakhta hai aur citations ke saath jawab deta hai.'),
    at([3], 'These tools do something. Connect only servers that you trust, and approve risky actions.', 'Ye tools kaam karte hain. Sirf bharose wale servers jorein, aur khatarnak kaam ki manzoori rakhein.'),
  ],
  'function-calling': [
    tr('The agent knows your function only from its description: name, purpose, parameters.', 'Agent aap ke function ko sirf us ki tafseel se jaanta hai: naam, maqsad, parameters.'),
    tr('No answer yet. The agent returns a `function_call` with the name and the values.', 'Abhi jawab nahi. Agent `function_call` wapas deta hai, naam aur values ke saath.'),
    tr('Now your own code runs. It checks permissions and limits before it touches the data.', 'Ab aap ka apna code chalta hai. Data ko haath lagane se pehle woh ijazat aur hadein dekhta hai.'),
    tr('The order system knows nothing about AI. It answers like for any other program.', 'Order system ko AI ka kuch pata nahi. Woh kisi bhi program ki tarah jawab deta hai.'),
    tr('This step is often forgotten: the result must go back, with the same `call_id`.', 'Ye qadam aksar bhool jata hai: nateeja wapas jana chahiye, usi `call_id` ke saath.'),
    tr('Only now does the agent write a sentence, based on the real status.', 'Ab ja kar agent jumla likhta hai, asal status ki buniyad par.'),
  ],

  // ---- 2.5 Text and speech -----------------------------------------------------------------------
  'text-app-gates': [
    tr('Ask this first. A failed item has an error code and a message, but no sentiment.', 'Pehle ye poochein. Nakaam item mein error code aur message hota hai, sentiment nahi.'),
    tr('0.6 is an example. Test the limit with real texts from your users.', '0.6 sirf misaal hai. Had ko apne users ke asal texts se test karein.'),
    tr('Results come in the same order as the documents, so you know which text they belong to.', 'Nateeje documents ki tarteeb mein aate hain, is liye pata hota hai ke kis text ke hain.'),
  ],
  'voice-ways': [
    tr('The start is the same for all three: somebody speaks to your app.', 'Teenon ki shuruaat ek hai: koi aap ki app se bolta hai.'),
    tr('Choose this when you need the transcript or your own text model. Three steps take time.', 'Ye tab chunein jab transcript ya apna text model chahiye. Teen qadam waqt lete hain.'),
    tr('With `modalities` you say what comes back: text, audio or both.', '`modalities` se aap batate hain ke kya wapas aaye: text, audio ya dono.'),
    tr('WebRTC fits browsers and mobile apps, WebSocket fits servers, SIP fits telephone systems.', 'WebRTC browser aur mobile apps ke liye, WebSocket servers ke liye, SIP telephone systems ke liye.'),
    tr('The user hears a voice in every case. Delay, control and cost make the difference.', 'User har surat mein awaaz sunta hai. Farq der, control aur kharche ka hai.'),
  ],
  'speech-events': [
    tr('This call returns at once. The recognition goes on in the background.', 'Ye call foran wapas aa jati hai. Recognition background mein chalti rehti hai.'),
    tr('Partial text: good for live captions, wrong for saving.', 'Adhoora text: live captions ke liye acha, save karne ke liye ghalat.'),
    tr('The same phrase again, now longer. This event fires many times.', 'Wohi jumla phir, ab lamba. Ye event bohat dafa aata hai.'),
    tr('The final text of the phrase. This is the one to save.', 'Jumlay ka aakhri text. Save isi ko karna hai.'),
    tr('A common bug: the program ends before anybody has spoken.', 'Aam bug: program kisi ke bolne se pehle khatam ho jata hai.'),
    tr('Your app decides when to stop, for example with a button.', 'App tay karti hai ke kab rukna hai, misaal ek button se.'),
    tr('After an error, such as a wrong key, there is also `canceled`. Its details say why.', 'Error par, jaise ghalat key, `canceled` bhi aata hai. Us ki tafseel wajah batati hai.'),
  ],

  // ---- 2.6 Vision --------------------------------------------------------------------------------
  'image-message': [
    tr('One message with a list of parts. Several pictures are possible, so name them in the text.', 'Ek message, hisson ki list ke saath. Kai tasveerein mumkin hain, is liye text mein un ka naam lein.'),
    tr('`input_text` or only `text`: the name tells you which API the code uses.', '`input_text` ya sirf `text`: naam se pata chalta hai ke code kaunsi API istemal karta hai.'),
    tr('A path on your computer does not work. The service needs a public address or the data itself.', 'Aap ke computer ka path kaam nahi karta. Service ko public address ya khud data chahiye.'),
    tr('`low` is enough for “Is there a dog?”. `high` is for small text and costs more tokens.', '“Is there a dog?” ke liye `low` kaafi hai. `high` chhote text ke liye hai aur zyada tokens leta hai.'),
    tr('The model can misread numbers or count badly. Let a person check important values.', 'Model numbers ghalat parh ya gin sakta hai. Aham values insan se check karwayein.'),
  ],
  'vision-picker': [
    tr('Words go in, a picture comes out. It arrives as base64 and must be decoded.', 'Alfaaz andar, tasveer bahar. Woh base64 mein aati hai aur decode karni hoti hai.'),
    tr('The mask marks the area that may change, for example only the background.', 'Mask woh hissa batata hai jo badal sakta hai, misaal sirf background.'),
    tr('For example “Is this shelf safe, and why?” You get free text, but no boxes with fixed scores.', 'Misaal “Is this shelf safe, and why?” Aap ko khula text milta hai, muqarrar scores wale boxes nahi.'),
    tr('The same features for every picture. Look at the end date before you start a new project.', 'Har tasveer ke liye wohi features. Naya project shuru karne se pehle aakhri tareekh dekhein.'),
  ],

  // ---- 2.7 Content Understanding -----------------------------------------------------------------
  'cu-map': [
    tr('Invoices, contracts, forms. Only here can a field use the method `extract`.', 'Invoices, contracts, forms. Sirf yahan field `extract` method le sakti hai.'),
    tr('Defects, shelves, charts. For the text in a photo use a document analyzer.', 'Nuqs, shelves, charts. Photo ke text ke liye document analyzer lein.'),
    tr('Calls and meetings: first a transcript with speakers, then fields such as reason and mood.', 'Calls aur meetings: pehle speakers wala transcript, phir wajah aur mood jaisi fields.'),
    tr('Picture and sound together, with a description for each segment.', 'Tasveer aur awaaz ek saath, har segment ki tafseel ke saath.'),
    tr('The analyzer is the recipe: which content, which fields, which method.', 'Analyzer nuskha hai: kaunsa content, kaunsi fields, kaunsa method.'),
    tr('The result has the same form for all four kinds, so your app needs only one way to read it.', 'Chaaron qismon ka nateeja ek hi shakal mein hai, is liye app ko parhne ka ek hi tareeqa chahiye.'),
  ],
  'cu-methods': [
    tr('One letter, three fields. Each field needs another method.', 'Ek khat, teen fields. Har field ko alag method chahiye.'),
    tr('The number is printed in the letter, so it is copied character by character.', 'Number khat mein chhapa hai, is liye harf ba harf copy hota hai.'),
    tr('No sentence in the letter says exactly this. The model writes it.', 'Khat mein bilkul aisa koi jumla nahi. Model isay likhta hai.'),
    tr('The value must come from your list. That keeps reports and filters clean.', 'Value aap ki list se honi chahiye. Is se reports aur filters saaf rehte hain.'),
  ],
  'image-analyzer-picker': [
    tr('Microsoft says that image analyzers are not optimized for text extraction.', 'Microsoft kehta hai ke image analyzers text extraction ke liye optimized nahi hain.'),
    tr('Every question is different, so a fixed list of fields does not help.', 'Har sawal alag hai, is liye fields ki muqarrar list kaam nahi aati.'),
    tr('Cheaper today for huge numbers of pictures, but it retires on 25 September 2028.', 'Aaj bohat zyada tasveeron ke liye sasta, magar 25 September 2028 ko retire hota hai.'),
    tr('Every picture returns the same keys, ready for a database: defect, count, condition.', 'Har tasveer wohi keys deti hai, database ke liye tayyar: defect, count, condition.'),
  ],
  'cu-lanes': [
    tr('You send the address of the file and no question. The analyzer already knows the fields.', 'Aap file ka address bhejte hain, sawal nahi. Analyzer ko fields pehle se pata hain.'),
    tr('The header `Operation-Location` holds the address of the result. Save it.', 'Header `Operation-Location` mein nateeje ka address hai. Isay save karein.'),
    tr('A second request, now with `GET`. It only asks and does not start the analysis again.', 'Doosri request, ab `GET` se. Ye sirf poochti hai, analysis dobara shuru nahi karti.'),
    tr('This is not an error. A long video needs more time than one page.', 'Ye error nahi. Lambi video ko ek page se zyada waqt chahiye.'),
    tr('Add a pause and a maximum number of tries. In the SDK, `result()` polls for you.', 'Waqfa aur koshishon ki had rakhein. SDK mein `result()` aap ke liye poll karta hai.'),
    tr('The other possible end is `Failed`. Show a clear message and keep the original file.', 'Doosra mumkin end `Failed` hai. Wazeh message dikhayein aur asal file rakhein.'),
    tr('`Succeeded` means that the analysis ran. It does not mean that every value is right.', '`Succeeded` ka matlab analysis chal gaya. Ye matlab nahi ke har value sahi hai.'),
  ],
};
