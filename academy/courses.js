// QUAD Academy by OSH — course catalogue. Edit prices/status here only.
// status: "open" (can enrol), "soon" (waitlist), "planned"
window.QA_COURSES = [
  { id:"nios10-maths", level:"NIOS Class 10", code:"211", title:"Mathematics", emoji:"📐",
    color:"#139fb3", price:999, status:"soon", page:"maths-211-app/",
    blurb:"Every chapter explained step by step, with exam-style practice and full answer keys.",
    langs:["English","Hindi"] },
  { id:"nios10-science", level:"NIOS Class 10", code:"212", title:"Science and Technology", emoji:"🔬",
    color:"#2f9b5c", price:999, status:"soon",
    blurb:"Clear concept videos, diagrams you can draw in the exam, and chapter tests.",
    langs:["English","Hindi"] },
  { id:"nios10-english", level:"NIOS Class 10", code:"202", title:"English", emoji:"📖",
    color:"#ff6b4f", price:999, status:"soon",
    blurb:"Lessons, grammar and writing practice with model answers for every question type.",
    langs:["English"] },
  { id:"nios-passpack", level:"NIOS Class 10", code:"5 subjects", title:"Pass Pack", emoji:"🎒",
    color:"#9a6f00", price:3999, status:"soon",
    blurb:"Five subjects together at a lower price. Study at your own pace.",
    langs:["English","Hindi"] },
  { id:"nios-ai-assistant", level:"New NIOS course", code:"Vocational", title:"AI Assistant", emoji:"🤖",
    color:"#6c45a8", price:999, status:"soon", page:"ai-assistant/",
    blurb:"46 video lessons, 166 Coding Lab tasks and timed mock tests for the NIOS AI Assistant course.",
    langs:["English"] },
  { id:"nios-bharatabhijnanam", level:"New NIOS course", code:"Indian Knowledge", title:"Bharatabhijnanam", emoji:"🪔",
    color:"#c0392b", price:null, status:"planned",
    blurb:"Guided reading, projects and fieldwork for NIOS's Indian Knowledge Traditions course.",
    langs:["English","Hindi"] },
  { id:"nios-ayurveda", level:"New NIOS course", code:"Ayurvedashastra", title:"Ayurveda for Daily Life", emoji:"🌿",
    color:"#1d6b2f", price:null, status:"planned",
    blurb:"Prepare for NIOS's Ayurvedashastra course: healthy living, food, yoga and wellness.",
    langs:["English","Hindi"] }
];

// ---- Full NIOS catalogue (all PLANNED; source: nios.ac.in course pages, checked 4 Dec 2026) ----
(function(){
  var C = window.QA_COURSES, have = {};
  C.forEach(function(c){ have[c.id] = 1; });
  function add(id, level, code, title, emoji, color, blurb){
    if (have[id]) return;
    C.push({ id:id, level:level, code:code, title:title, emoji:emoji, color:color, price:null, status:"planned", blurb:blurb, langs:["English"] });
  }
  var s10 = [
    ["hindi","201","Hindi","📝"],["social","213","Social Science","🌍"],["culture","223","Indian Culture and Heritage","🏛️"],
    ["painting","225","Painting","🎨"],["dataentry","229","Data Entry Operations","⌨️"],["homesci","216","Home Science","🏠"],
    ["economics","214","Economics","📊"],["business","215","Business Studies","💼"],["psychology","222","Psychology","🧠"],
    ["accountancy","224","Accountancy","🧾"],["sanskrit","209","Sanskrit","🕉️"],["urdu","206","Urdu","✒️"],
    ["entrepreneurship","249","Entrepreneurship","🚀"],["logistics","258","Logistics and Supply Chain Management","🚚"],
    ["warehouse","259","Warehouse Principles and Inventory Management","📦"]
  ];
  s10.forEach(function(x){ add("nios10-"+x[0], "NIOS Class 10", x[1], x[2], x[3], "#4a6fa5", "Planned NIOS Class 10 course: lessons, practice and answer keys."); });
  var s12 = ["Mathematics","Physics","Chemistry","Biology","English","Hindi","History","Geography","Political Science","Economics","Business Studies","Accountancy","Psychology","Computer Science","Sociology","Environmental Science","Data Entry Operations","Introduction to Law"];
  s12.forEach(function(t){ add("nios12-"+t.toLowerCase().replace(/[^a-z]+/g,"-"), "NIOS Class 12", "Senior Secondary", t, "🎓", "#7a4fa5", "Planned NIOS Class 12 course: lessons, practice and answer keys."); });
  add("nios-cyber-assistant","New NIOS course","670","Cyber Security Assistant","🛡️","#6c45a8","Coming next: video lessons, practice labs and mock tests for the NIOS Cyber Security Assistant course (670, NSQF Level 3).");
  add("nios-ithelpdesk","New NIOS course","Vocational","IT Helpdesk Attendant","🖥️","#2c7a7b","Planned: NIOS's new IT Helpdesk Attendant certificate course.");
  add("nios-firemarshal","New NIOS course","Vocational","Fire Marshal","🧯","#c05621","Planned: NIOS's new Fire Marshal certificate course.");
})();
