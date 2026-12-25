import re,json
def R(*w): return re.compile('|'.join(w),re.I)
WOW=[
 ('games','Game videos & how to play','🎮',R('how to play','gameplay','play free','play the game','new game','ಆಡುವುದು ಹೇಗೆ','कैसे खेलें')),
 ('albums','Albums & jukeboxes','🎶',R('jukebox','album','ಆಲ್ಬಮ್','Puja Songs 2026','Songs 2026 🪔','full story all 9')),
 ('heart','Songs for the heart','💛',R('purana sandook','vachana','banavasi','birha','बिरहा','पिया','ख़त','खत','पुराना संदूक','teri yaad','तेरी याद','bhavageethe','ಭಾವ','folk fusion','paanch minute','husband','purandara','kabir.*song','ಬೆಳಗಿನ ಬೆರಗು','ghazal','doha','memory song')),
 ('thought','A Thought a Day · Gita stories','🌱',R('thought a day','ದಿನಕ್ಕೊಂದು','रोज़ एक विचार','gita stor','गीता कहानि','ಗೀತೆಯ ಕಥೆ','can.t decide')),
 ('scripture','Shlokas & scripture series','📿',R('shiva sutra','ಏಕೆ ಮನವೇ','gita saara','bhagavad gita in kannada','ಶಿವ ಸೂತ್ರ','शिव सूत्र','nirvana','निर्वाण','shloka','ಶ್ಲೋಕ','श्लोक','chalisa','ashtottara','अष्टोत्तर','ಅಷ್ಟೋತ್ತರ','108 names','sanskrit','दीपोत्सव')),
 ('ayyappa','Swami Ayyappa','🛕',R('ayyappa','ಅಯ್ಯಪ್ಪ','manikanta','ಮಣಿಕಂಠ','sabari','ಶಬರಿ','ஐயப்ப','అయ్యప్ప','അയ്യപ്പ','മണികണ്ഠ','മകരജ്യോതി','శబరి','పంబా','மலை','மணிகண்ட','பம்ப','பதினெட்டா','harihara','ಹರಿಹರ','హరిహర','dharmadeep','ధర్మదీప','దీపారాధన','మణికంఠ','irumudi','mandala','സ്വാമി','ശരണം','malikappura','ಮಾಳಿಗಪುರ','ಎರುಮೇಲಿ','ಪೇಟ್ಟ','ಶರಂಕುತ್ತಿ','ಮಹಿಷಿ','ಕಾಯುವೆ ನಾನು','ಬೆಳಕಿನ ಕನ್ಯೆ','ಕಾಡಿನ ದಾರಿ','vavar','ಹದಿನೆಂಟ')),
 ('deepavali',"Deepavali · Diya's Bharat Yatra",'🪔',R('diya','ರಕ್ತಬೀಜ','ಯಮರಾಜ','ಯಮ ಮತ್ತು','ವಾಮನ','ಮಹಾಬಲಿ','ದುರ್ವಾಸ','ನರಕಾಸುರ','वामन','रक्तबीज','ದಿಯಾ','दिया','deepavali','diwali','दीवाली','दीपावली','ದೀಪಾವಳಿ','dhanteras','धनतेरस','bhai dooj','भाई दूज','kali puja','narak','lakshmi puja','ಬಲಿಪಾಡ್ಯಮಿ','bali padyami','ಬೆಳಗಲಿ ದೀಪ','kamalamukhi','कमलमुखि')),
 ('navratri','Navratri & Dasara','🔱',R('navratri','navaratri','ನವರಾತ್ರಿ','नवरात्रि','నవరాత్రి','dasara','ದಸರಾ','dussehra','vijayadashami','माँ ','ಮಾ ಕಾಳರಾತ್ರಿ','ಮಹಾಗೌರಿ','ಸಿದ್ಧಿದಾತ್ರಿ','durga','katyayani','कात्यायनी')),
 ('rajyotsava','Kannada Rajyotsava','💛',R('rajyotsava','ರಾಜ್ಯೋತ್ಸವ','ನನ್ನ ನುಡಿ','ಬನವಾಸಿ','ಕಾವೇರಿ')),
 ('weekday','Weekday devotional songs','🌼',R('shiva','ಶಿವ','शिव','sai','ಸಾಯಿ','raghavendra','ರಾಯರ','ರಾಘವೇಂದ್ರ','hanuman','ಹನುಮ','ganesha','ಗಣಪ','lakshmi','ಲಕ್ಷ್ಮಿ','लक्ष्मी','shani','ಶನಿ','gowri','ಗೌರಿ','guruvara','ಗುರುವಾರ','monday','tuesday','wednesday','thursday','friday','saturday','sunday','surya','krishna','ಮನದ ದೀಪ','ಬಡವ ನಾನು','ಬಿಲ್ವ','ನೀಲಕಂಠ','ನಂದಿ','ದಾಸನ','ಕಾರ್ತೀಕ','ಗಂಗಾಧರ')),
 ('mauna','Mauna · scam alert stories','🦉',R('mauna','ಮೌನ','मौना','मौन')),
 ('ai','AI vs real India','🤖',R('asked ai','ai से')),
 ('art','Watch it form · Rangoli & art','🎨',R('rangoli','mehendi','warli','ರಂಗೋಲಿ','रंगोली','watch it form','kolam','satisfying')),
]
QUAD=[
 ('papers','Board papers solved in full','📝',R('board paper','paper 3','paper 31','2025-26 \\(set')),
 ('live','Full lessons & live revision','🎥',R('full lesson','full revision','live','quad40','part 1\\)','square up','reactivity series')),
 ('maths','Maths · important questions','📐',R('maths','real numbers','lcm','hcf','sqp','tan\\(','perpendicular bisector','wheel','zeroes','polynomial','linear equation','quadratic','arithmetic progression','triangle','coordinate','trigonometr','heights and distances','circles','areas related','surface area','statistics','probability','bpt','\\bap\\b','nth term')),
 ('science','Science · important questions','🔬',R('science','chemical','acid','metal','carbon','life process','control and coord','reproduc','heredity','light','human eye','electric','magnetic','environment','biolog','chromosome','enzyme','cerebr','reflex','spirogyra','biodegrad','calcium','ph ','litmus')),
]
OSH=[
 ('ai','AI Assistant course · NIOS 672','🤖',R('ai assistant','python','numpy','pandas','machine learning','\\bai\\b')),
 ('maths','NIOS Maths','📐',R('maths','math','trig','age problem','consecutive','a²','a³','\\(a \\+ b\\)','×','linear equation','number system','surds','exponent','vedic','ganak','time machine','sutra.*math')),
 ('science','NIOS Science','🔬',R('science','atom','gold foil','electron','roti','acid','base','salt','metal','vernier','units and measurement','significant figures','si units','\\bph\\b','reactivity')),
 ('english','NIOS English','📖',R('english','letter','homophone','word bank','grammar')),
 ('homeschool','Homeschooling with OSH','🏡',R('homeschool','होमस्कूल','टीचर','school','स्कूल','college','कॉलेज','परीक्षा','sunday night','रविवार','6 a.m','अलार्म','spark','चिंगारी','jobs','नौकरि','एआई','who decides','बच्चा क्या','small book','छोटी सी किताब')),
 ('gurukul','Gurukul life lessons','🪷',R('gurukul','गुरुकुल','ಗುರುಕುಲ')),
]
def classify(rules,title):
    for k,name,emo,rx in rules:
        if rx.search(title): return k
    return 'more'
