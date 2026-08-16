const express = require("express");
const path = require("path");
const fs = require("fs");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({limit:"1mb"}));
app.use(express.static(path.join(__dirname, "public")));

const languages = JSON.parse(fs.readFileSync(path.join(__dirname,"data","languages.json"),"utf8"));

const coreCourses = {
  en: {name:"English", rtl:false, lessons:[
    {id:"en-1",title:"Greetings",level:"A1",items:[
      ["Hello","হ্যালো"],["Good morning","সুপ্রভাত"],["How are you?","কেমন আছ?"],
      ["Thank you","ধন্যবাদ"],["Goodbye","বিদায়"]
    ]},
    {id:"en-2",title:"Everyday sentences",level:"A1",items:[
      ["I am learning English.","আমি ইংরেজি শিখছি।"],["What is your name?","তোমার নাম কী?"],
      ["Nice to meet you.","তোমার সাথে দেখা হয়ে ভালো লাগল।"],["Please help me.","দয়া করে আমাকে সাহায্য করো।"]
    ]}
  ]},
  bn: {name:"বাংলা",rtl:false, lessons:[
    {id:"bn-1",title:"শুভেচ্ছা",level:"A1",items:[
      ["হ্যালো","Hello"],["সুপ্রভাত","Good morning"],["কেমন আছ?","How are you?"],
      ["ধন্যবাদ","Thank you"],["বিদায়","Goodbye"]
    ]},
    {id:"bn-2",title:"দৈনন্দিন বাক্য",level:"A1",items:[
      ["আমি বাংলা শিখছি।","I am learning Bengali."],["তোমার নাম কী?","What is your name?"],
      ["তোমার সাথে দেখা হয়ে ভালো লাগল।","Nice to meet you."]
    ]}
  ]},
  ar: {name:"العربية",rtl:true, lessons:[
    {id:"ar-1",title:"التحيات",level:"A1",items:[
      ["مرحبا","Hello"],["صباح الخير","Good morning"],["كيف حالك؟","How are you?"],
      ["شكرا","Thank you"],["مع السلامة","Goodbye"]
    ]},
    {id:"ar-2",title:"جمل يومية",level:"A1",items:[
      ["أنا أتعلم العربية.","I am learning Arabic."],["ما اسمك؟","What is your name?"],
      ["سعيد بلقائك.","Nice to meet you."]
    ]}
  ]},
  hi: {name:"हिन्दी",rtl:false, lessons:[
    {id:"hi-1",title:"अभिवादन",level:"A1",items:[
      ["नमस्ते","Hello"],["सुप्रभात","Good morning"],["आप कैसे हैं?","How are you?"],
      ["धन्यवाद","Thank you"],["अलविदा","Goodbye"]
    ]},
    {id:"hi-2",title:"रोज़मर्रा के वाक्य",level:"A1",items:[
      ["मैं हिंदी सीख रहा हूँ।","I am learning Hindi."],["आपका नाम क्या है?","What is your name?"],
      ["आपसे मिलकर खुशी हुई।","Nice to meet you."]
    ]}
  ]},
  ur: {name:"اردو",rtl:true, lessons:[
    {id:"ur-1",title:"سلام اور تعارف",level:"A1",items:[
      ["السلام علیکم","Peace be upon you"],["صبح بخیر","Good morning"],["آپ کیسے ہیں؟","How are you?"],
      ["شکریہ","Thank you"],["اللہ حافظ","Goodbye"]
    ]},
    {id:"ur-2",title:"روزمرہ کے جملے",level:"A1",items:[
      ["میں اردو سیکھ رہا ہوں۔","I am learning Urdu."],["آپ کا نام کیا ہے؟","What is your name?"],
      ["آپ سے مل کر خوشی ہوئی۔","Nice to meet you."]
    ]}
  ]}
};

app.get("/api/languages",(req,res)=>res.json(languages));
app.get("/api/course/:code",(req,res)=>{
  const code=req.params.code;
  if(coreCourses[code]) return res.json(coreCourses[code]);
  const meta=languages.find(x=>x.code===code);
  if(!meta) return res.status(404).json({error:"Language not found"});
  // A real course is generated from the platform schema; no fake translations are claimed.
  res.json({name:meta.name,rtl:["ar","ur","fa","he","ps","dv"].includes(code),lessons:[]});
});
app.post("/api/translate",(req,res)=>{
  res.status(501).json({
    error:"Translation provider is not configured.",
    message:"Set TRANSLATE_URL and optionally TRANSLATE_KEY on your server, then connect a permitted translation service."
  });
});

app.get("*",(req,res)=>res.sendFile(path.join(__dirname,"public","index.html")));
app.listen(PORT,()=>console.log(`LinguaVerse running on http://localhost:${PORT}`));
