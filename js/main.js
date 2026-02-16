/* eslint-env browser */
gsap.registerPlugin(ScrollTrigger);

const eraInfo = {
  sparta: { title: 'Sparta, Greece', date: 'c. 700–146 BCE', desc: 'Women exercised publicly and owned property. Men were state property from age 7. The most "liberated" women in the ancient world.', game: 'Endure the Agoge' },
  athens: { title: 'Athens, Greece', date: 'c. 508–322 BCE', desc: "The birthplace of democracy — for men only. Women couldn't own property or leave the house without escort.", game: 'Who Speaks?' },
  viking: { title: 'Viking Scandinavia', date: 'c. 793–1066 CE', desc: 'Women could divorce men for bad grooming. They managed entire estates and controlled household wealth.', game: "Skald's Verse" },
  igbo: { title: 'Igbo, West Africa', date: 'Pre-colonial', desc: 'No patriarchy. Women ran separate economies and held political power.', game: 'Market Day' },
  bugis: { title: 'Bugis, Indonesia', date: 'Pre-colonial to present', desc: 'Five recognized genders. Your gender was determined by your social role, not your body.', game: 'Five Genders' },
  hijra: { title: 'Mughal India', date: 'c. 1500–1700 CE', desc: 'A third gender — the hijra — held real power. Eunuchs commanded armies and managed empires.', game: 'Bridge Between Worlds' },
  mosuo: { title: 'Mosuo, China', date: 'Traditional / ongoing', desc: 'Women own everything. Romantic relationships are "walking marriages" with no cohabitation.', game: 'Walking Marriage' },
  edo: { title: 'Edo Japan', date: '1603–1868 CE', desc: 'Men wore makeup and elaborate silk. Aesthetic refinement was the peak of masculinity.', game: 'Refine the Aesthetic' },
  weimar: { title: 'Weimar Berlin', date: '1919–1933 CE', desc: 'A brief explosion of gender freedom — crushed by the Nazis in 14 years.', game: '14 Years of Freedom' },
  machismo: { title: 'Mexico', date: '1950s–1970s', desc: 'Marianismo and machismo — complementary gender prisons.', game: 'Hold It In' },
  fifties: { title: '1950s America', date: '1945–1965 CE', desc: 'The "traditional" gender roles — invented by advertisers, lasting only 15 years.', game: 'Sign Here' }
};

const eraYears = { sparta: -700, athens: -450, viking: 793, igbo: 1400, bugis: 1500, hijra: 1550, mosuo: 1600, edo: 1603, weimar: 1920, machismo: 1955, fifties: 1950 };
const eraRanges = { sparta: [-700, 146], athens: [-508, -322], viking: [793, 1066], igbo: [1200, 1900], bugis: [1400, 1970], hijra: [1500, 1700], mosuo: [1400, 1970], edo: [1603, 1868], weimar: [1919, 1933], machismo: [1940, 1975], fifties: [1945, 1965] };

const storyData = {
  sparta: {
    intro: { scene: 'Your birth', title: 'You are born in Sparta, 480 BCE.', text: 'At birth, <em>every</em> Spartan child — boy or girl — is inspected by state elders. Weak infants are left on the mountainside. You survive. Your life now belongs to the state, and it will be shaped by rules unlike anywhere else in Greece.', dyk: 'Spartan women were the <strong>only Greek women</strong> who could exercise publicly, own property independently, and speak in public assemblies.' },
    choices: [{ letter: 'A', title: 'Be born female', desc: 'More freedom than any woman in Greece — train, own land, manage estates.', next: 1 }, { letter: 'B', title: 'Be born male', desc: 'Destined for military service from age 7. State property until 30.', next: 2 }],
    narrative: { scene: 'Age 7 — Taken from home', title: 'State soldiers arrive. You leave your mother forever.', text: 'Every Spartan boy is removed from his family and placed in the <em>agoge</em> — a military boarding school. You sleep on the ground, eat barely enough, and are deliberately starved to teach you to steal. If caught, you are beaten — not for stealing, but for <em>getting caught</em>.', dyk: 'Spartan men lived in <strong>military barracks until age 30</strong> — even after marriage.' },
    gameScene: { scene: 'The test', title: 'Endure the agoge', desc: 'Hold your composure. Click "Endure" to hold back the stress. Don\'t let the meter fill — Spartan boys who broke were shamed.' },
    outcomes: {
      1: { title: 'Your life in Sparta', text: 'You lived as one of the most powerful women in the ancient world — physically trained, economically independent, publicly visible. None of this was "natural." It was constructed.', reflection: 'In Athens — just 150 miles away — you would have been confined to your home. Same biology. Completely different "femininity."' },
      2: { title: 'Your life in Sparta', text: 'You became exactly what the state designed: silent, obedient, emotionally controlled. You had no property, no family life, and no identity outside the military until age 30.', reflection: 'Modern masculinity tells men to be stoic. Sparta took that logic to its endpoint: men as literal state property.' }
    }
  },
  athens: {
    intro: { scene: 'Your birth', title: 'You are born in Athens, 450 BCE.', text: 'This is the golden age of Athenian democracy. But "citizen" means free adult male. Women, enslaved people, and foreigners are excluded. Your fate depends entirely on your sex.', dyk: 'The word "idiot" (<em>idiotes</em>) in Athens meant "private citizen" — someone who didn\'t participate in public life. <strong>All women were idiots</strong>.' },
    choices: [{ letter: 'A', title: 'Be born female', desc: 'Confined to the home, legally owned by a male guardian.', next: 1 }, { letter: 'B', title: 'Be born male', desc: 'The agora, philosophy, and political power await.', next: 2 }],
    narrative: { scene: 'The agora', title: 'Who may speak?', text: 'In Athens, only free adult men could address the Assembly, testify in court, or participate in political life. Your wife is at home. You barely know her. She was 14 when you married; you were 30. This is normal.', dyk: 'Athenian men hosted <strong>all-male symposia</strong> where important political discussions happened. Women\'s exclusion meant exclusion from intellectual life entirely.' },
    gameScene: { scene: 'Who speaks?', title: 'Who Speaks in the Agora?', desc: 'In Athens, only free adult men could speak in public. Identify who would be allowed to address the Assembly.' },
    outcomes: {
      1: { title: 'Your life in Athens', text: 'You lived inside walls — the gynaikonitis, the marriage, the guardianship. You were legally invisible: no property, no testimony, no political voice.', reflection: '150 miles south, a Spartan woman was running an estate and speaking in assemblies. Same century. Completely different "femininity."' },
      2: { title: 'Your life in Athens', text: 'You exercised the most radical political freedom the ancient world had ever seen. And you never questioned who was excluded. The agora was a male space.', reflection: 'Athens proves that "democracy" and "equality" are not the same thing.' }
    }
  },
  viking: {
    intro: { scene: 'Your birth', title: 'You are born in a Norse settlement, 900 CE.', text: 'The sea is cold and the winters are long. But gender here works differently than the Christian kingdoms to the south. Women here have <em>legal rights</em> that European women won\'t see again for a thousand years.', dyk: 'Viking women could divorce their husbands for <strong>bad grooming</strong>. They managed entire estates and could own land.' },
    choices: [{ letter: 'A', title: 'Be born female', desc: 'Run estates, own property, and leave men who disappoint you.', next: 1 }, { letter: 'B', title: 'Be born male', desc: 'Raids, poetry, and dying well — the sword AND the word.', next: 2 }],
    narrative: { scene: 'Two paths', title: 'Your father asks what kind of man you\'ll be.', text: 'In Norse society, there are two paths to glory: the <em>sword</em> and the <em>word</em>. Warriors earn fame through raids. Skalds (poets) earn fame through verses recited for generations. Both are equally masculine.', dyk: 'Norse poetry was considered <strong>a form of magic</strong>. Odin was god of war AND poetry.' },
    gameScene: { scene: 'The skald\'s verse', title: 'Complete the verse', desc: 'Among Vikings, poetry was as masculine as warfare. Choose the right word.' },
    outcomes: {
      1: { title: 'Your life in Viking Scandinavia', text: 'Your femininity was defined by competence, authority, and economic power. Norse society needed women who could run everything.', reflection: 'The "helpless maiden" trope didn\'t apply here. Viking women weren\'t protected — they were powerful.' },
      2: { title: 'Your life in Viking Scandinavia', text: 'Norse masculinity had room for both violence and beauty. A man could wield a sword at dawn and compose a love poem by firelight.', reflection: 'In 1950s America, a man who wrote poetry was suspect. Masculinity is whatever a culture decides.' }
    }
  }
};

// Additional story data - split for readability and to avoid linter issues
const moreStoryData = {
  igbo: {
    intro: { scene: 'Your birth', title: 'You are born into an Igbo village, pre-colonial Nigeria.', text: 'There is no king. No patriarch controls your village. Women have their <em>own</em> political assemblies with real power. Your mother is a trader who controls her own wealth.', dyk: 'The Igbo had <strong>no concept of female subordination</strong> before colonization. Women owned property and ran markets.' },
    choices: [{ letter: 'A', title: 'Be born female', desc: 'Run the marketplace, own property, take titles.', next: 1 }, { letter: 'B', title: 'Be born male', desc: 'Power through yams and titles — women are your equals.', next: 2 }],
    narrative: { scene: 'The marketplace', title: 'Your mother teaches you to trade.', text: 'The market is <em>women\'s space</em>. Here, women negotiate, set prices, and accumulate wealth. Your mother keeps her earnings separate from your father. This is normal.', dyk: 'When British colonizers tried to tax Igbo women in 1929, <strong>10,000 women organized a mass protest</strong>.' },
    gameScene: { scene: 'Market Day', title: 'Market Day', desc: 'Igbo women controlled the marketplace. Match each good to its fair price.' },
    outcomes: {
      1: { title: 'Your life in Igbo society', text: 'You became a political leader without a husband, without male permission. This wasn\'t feminism — it was just how things worked.', reflection: 'British colonizers imported patriarchy because they couldn\'t imagine female political authority.' },
      2: { title: 'Your life in Igbo society', text: 'Your masculinity was defined by what you built, not who you dominated. Your wife\'s success complemented yours.', reflection: 'Igbo masculinity defined itself through power WITH women. Same men, different scripts.' }
    }
  },
  bugis: {
    intro: { scene: 'Your birth', title: 'You are born in South Sulawesi. Your gender is... not yet decided.', text: 'Among the Bugis, there are <em>five</em> recognized genders. Your biological sex is one thing. Your <em>gender</em> — your social role — is something you and your community will determine.', dyk: 'The five Bugis genders: <strong>oroané</strong>, <strong>makkunrai</strong>, <strong>calalai</strong>, <strong>calabai</strong>, and <strong>bissu</strong> (transcendent).' },
    choices: [{ letter: 'A', title: 'Follow your assigned role', desc: 'Live as the gender matching your body.', next: 1 }, { letter: 'B', title: 'Explore a different role', desc: 'You feel drawn to roles that don\'t match your body.', next: 2 }],
    narrative: { scene: 'Recognition', title: 'Your community sees you clearly.', text: 'You notice others who don\'t fit the expected path — and nobody treats them as broken. A biological male lives as calabai: cooking, managing household, married to a man. This is <em>normal</em>.', dyk: 'In Bugis society, a biological male who became calabai was <strong>not considered homosexual</strong> — they were a different gender.' },
    gameScene: { scene: 'Five Genders', title: 'Five Genders', desc: 'The Bugis recognize five genders. Drag each person to the right role.' },
    outcomes: {
      1: { title: 'Your life among the Bugis', text: 'You lived in a society where gender was a role, not a sentence. Five genders, all legitimate.', reflection: 'Western societies spent centuries insisting there are only two. The Bugis prove otherwise.' },
      2: { title: 'Your life among the Bugis', text: 'You changed gender roles and society adapted to you — not the other way around. No closet, no need for one.', reflection: 'In many Western countries, trans people face legal battles. In Bugis society, gender fluidity has been normal for centuries.' }
    }
  },
  hijra: {
    intro: { scene: 'Your birth', title: 'You are born in Mughal India, 1600.', text: 'Society here recognizes something the West doesn\'t: some people exist outside the male/female binary. The <em>hijra</em> — a third gender — hold positions of immense power.', dyk: 'Mughal emperor Akbar had close relationships with hijra. Some became the <strong>most powerful people in the empire</strong>.' },
    choices: [{ letter: 'A', title: 'Live within the binary', desc: 'Be born as man or woman — roles defined by class and family.', next: 1 }, { letter: 'B', title: 'Discover your place outside', desc: 'You sense your spirit doesn\'t align with male or female.', next: 2 }],
    narrative: { scene: 'The zenana', title: 'Walls — and power.', text: 'Life in the zenana (women\'s quarters) is secluded but not powerless. Royal women wield enormous influence. The intermediaries between men\'s and women\'s worlds? Often hijra.', dyk: 'Hijra held positions of trust precisely <strong>because they stood outside gender competition</strong>.' },
    gameScene: { scene: 'Bridge', title: 'Bridge Between Worlds', desc: 'Hijra moved between men\'s and women\'s spaces. Click the bridge to cross.' },
    outcomes: {
      1: { title: 'Your life in Mughal India', text: 'You lived behind walls that concealed real power. The zenana wasn\'t just a prison — it was a political arena.', reflection: 'Athens confined women and stripped power. Mughals confined women but let them keep enormous influence.' },
      2: { title: 'Your life in Mughal India', text: 'You found a community and a role that honored who you are. Your gender wasn\'t a problem — it was a position to fill.', reflection: 'South Asia recognized non-binary people for over 2,000 years. The "gender binary" isn\'t human nature.' }
    }
  },
  mosuo: {
    intro: { scene: 'Your birth', title: 'You are born into the Mosuo people, near Lugu Lake.', text: 'Women own <em>everything</em> — houses, land, livestock. Children belong to their mother\'s family. There is no marriage in the Western sense — instead, <em>tisese</em> (walking marriages): a man visits at night and leaves at dawn.', dyk: 'The Mosuo have practiced matrilineal kinship for roughly <strong>2,000 years</strong>.' },
    choices: [{ letter: 'A', title: 'Be born female', desc: 'You will own the house, the land, and make all decisions.', next: 1 }, { letter: 'B', title: 'Be born male', desc: 'You live in your mother\'s house, visit lovers, but own nothing.', next: 2 }],
    narrative: { scene: 'Walking marriage', title: 'A man asks to visit you. You decide.', text: 'He comes at night, with your permission. He leaves at dawn. If you like him, he can return. If not, you don\'t open the door. Children belong entirely to your household.', dyk: 'Mosuo women can have multiple partners with <strong>zero shame</strong>. The concept of "illegitimacy" doesn\'t exist.' },
    gameScene: { scene: 'Your door', title: 'Walking Marriage', desc: 'As a Mosuo woman, you choose who may visit tonight. Select one.' },
    outcomes: {
      1: { title: 'Your life among the Mosuo', text: 'You lived with complete sexual and romantic autonomy. No man ever owned you or controlled your property.', reflection: 'In 1950s America, a woman with multiple partners was "ruined." Among the Mosuo, she was normal.' },
      2: { title: 'Your life among the Mosuo', text: 'Your masculinity wasn\'t defined by ownership. You supported your sisters\' household. Your love wasn\'t transactional.', reflection: 'Western masculinity ties fatherhood to biological paternity. Mosuo masculinity ties caregiving to the maternal family.' }
    }
  },
  edo: {
    intro: { scene: 'Your birth', title: 'You are born in Edo Japan, 1700.', text: 'Society is rigidly ordered. But gender here looks <em>nothing</em> like what you\'d expect. Men obsess over beauty, fashion, and aesthetic refinement.', dyk: 'Male beauty culture in Edo Japan was <strong>more elaborate than female</strong>. Men spent hours on grooming and silk.' },
    choices: [{ letter: 'A', title: 'Be born male', desc: 'Masculinity means perfume, poetry, and elaborate hairstyles.', next: 1 }, { letter: 'B', title: 'Be born female', desc: 'Your freedom depends on your class — wife or courtesan.', next: 2 }],
    narrative: { scene: 'The mirror', title: 'You spend an hour styling your topknot.', text: 'Your chonmage requires oils, combs, careful arrangement. You wear silk. You apply subtle makeup. None of this makes you less of a man — <em>aesthetic refinement is a masculine virtue</em>.', dyk: 'Kabuki actors who played women\'s roles became society\'s <strong>ideal of femininity</strong> — more "feminine" than actual women.' },
    gameScene: { scene: 'Refine', title: 'Refine the Aesthetic', desc: 'Rank these elements by importance in Edo male beauty culture.' },
    outcomes: {
      1: { title: 'Your life in Edo Japan', text: 'Your masculinity was defined by beauty, art, and emotional refinement. You wore more makeup than your wife.', reflection: 'In 1950s America, a man in makeup was deviant. In Edo Japan, a man without it was embarrassing.' },
      2: { title: 'Your life in Edo Japan', text: 'Your femininity was defined by self-erasure. Courtesans had more education and autonomy than respectable wives.', reflection: '"Respectability" meant the most restriction. The women with the most autonomy were those society looked down on.' }
    }
  },
  weimar: {
    intro: { scene: 'Your birth', title: 'You are born in Berlin, 1905.', text: 'World War I has devastated Europe. In its ruins, something extraordinary emerges: <em>freedom</em>. Women won the vote in 1919. The "New Woman" wears short hair and works in offices. The world\'s first gender-affirming medicine exists. It will last 14 years.', dyk: 'When the Nazis destroyed Hirschfeld\'s Institute in 1933, they burned <strong>20,000 volumes</strong> of research.' },
    choices: [{ letter: 'A', title: 'Be born female', desc: 'The "New Woman" — short hair, nightclubs, independence.', next: 1 }, { letter: 'B', title: 'Discover your identity', desc: 'You\'re queer or gender-nonconforming. Berlin has a place for you.', next: 2 }],
    narrative: { scene: 'The New Woman', title: 'You cut your hair short. Your mother weeps.', text: 'You work in an office. You go to cabarets. You smoke in public. You date who you want. Your mother doesn\'t recognize you. You don\'t care. This is <em>your</em> era.', dyk: 'The "New Woman" wasn\'t just fashion — she was a <strong>political threat</strong>. Conservatives blamed her for "moral decay."' },
    gameScene: { scene: '14 years', title: '14 Years of Freedom', desc: 'Weimar\'s gender freedom lasted only 14 years. How much can you experience before time runs out?' },
    outcomes: {
      1: { title: 'Your life in Weimar Berlin', text: 'You documented the most radical gender experiment in European history. Then the Nazis burned it all.', reflection: 'Weimar proves gender freedom is possible — and must be actively defended.' },
      2: { title: 'Your life in Weimar Berlin', text: 'You lived in a 14-year window when being yourself was possible. The communities you built were destroyed.', reflection: 'Every right queer and trans people have today was pioneered in Weimar — then lost, then reinvented.' }
    }
  },
  machismo: {
    intro: { scene: 'Your birth', title: 'You are born in Mexico City, 1955.', text: 'Two invisible forces shape your life: <em>marianismo</em> and <em>machismo</em>. If you\'re a girl, you\'ll be measured against the Virgin Mary — pure, self-sacrificing. If you\'re a boy, you\'ll be expected to dominate, provide, never show weakness.', dyk: 'The term "marianismo" wasn\'t coined until <strong>1973</strong>. The system was so naturalized it had no name.' },
    choices: [{ letter: 'A', title: 'Be born female', desc: 'Marianismo — spiritual superiority that disguises confinement.', next: 1 }, { letter: 'B', title: 'Be born male', desc: 'Machismo — power that disguises emotional devastation.', next: 2 }],
    narrative: { scene: 'The test', title: 'Your father takes you aside.', text: '"A man provides. A man protects. A man does not cry." You will get a job, marry, support a family. You will never admit fear, sadness, or doubt. <em>Machismo</em> isn\'t just confidence — it\'s the erasure of male vulnerability.', dyk: 'Machismo paradoxically creates vulnerability: a "true man" <strong>cannot admit financial struggles or ask for help</strong>.' },
    gameScene: { scene: 'Hold it in', title: 'Hold It In', desc: 'Your feelings are rising. Tap to suppress them before the meter fills.' },
    outcomes: {
      1: { title: 'Your life in Mexico', text: 'Marianismo told you your confinement was sacred — that suffering made you a saint. The system didn\'t need locks when it had the Virgin Mary.', reflection: 'Athens used law. Sparta used the state. Marianismo used God. Each found a different tool.' },
      2: { title: 'Your life in Mexico', text: 'Machismo gave you power over others and took away power over yourself. You controlled your family but couldn\'t control your loneliness.', reflection: 'In Edo Japan, emotional refinement was masculine. Machismo made emotional expression impossible.' }
    }
  },
  fifties: {
    intro: { scene: 'Your birth', title: 'You are born in suburban America, 1952.', text: 'The war is over. Television teaches everyone exactly what a man and a woman should be. Your parents want one thing: <em>normalcy</em>. And normalcy has very specific rules.', dyk: 'The "traditional" 1950s housewife was <strong>a 15-year marketing campaign</strong>, not a timeless norm.' },
    choices: [{ letter: 'A', title: 'Be born female', desc: 'Bobby socks, home economics, "Who will you marry?"', next: 1 }, { letter: 'B', title: 'Be born male', desc: 'Crew cuts, breadwinning, you will never cry.', next: 2 }],
    narrative: { scene: 'Graduation day', title: 'Your guidance counselor asks about your plans.', text: 'The options: nurse, teacher, or secretary — until you get married. College is the place to get your <em>"Mrs. degree."</em> Your mother married at 19.', dyk: 'In 1950s America, women <strong>could not open a bank account</strong> without a husband\'s or father\'s co-signature.' },
    gameScene: { scene: 'Sign here', title: 'Sign Here', desc: 'Try to open a bank account on your own.' },
    outcomes: {
      1: { title: 'Your life in 1950s America', text: 'You followed every rule. You did everything "right." And you\'re miserable — because the system was designed for someone else\'s benefit.', reflection: 'A Spartan woman would have managed an estate. An Igbo woman would have run a trading business. You can\'t open a bank account alone.' },
      2: { title: 'Your life in 1950s America', text: 'You performed masculinity perfectly. The house, the car, the wife, the kids. So why do you drink alone every night?', reflection: 'In Edo Japan, men were expected to be aesthetically refined. The "real men don\'t cry" rule isn\'t universal.' }
    }
  }
};

Object.assign(storyData, moreStoryData);

function updateTimeSlider(val) {
  val = parseInt(val, 10);
  document.getElementById('mapYear').textContent = (val < 0 ? Math.abs(val) + ' BCE' : val + ' CE');
  const pct = ((val - (-700)) / (1970 - (-700))) * 100;
  document.getElementById('timeFill').style.width = pct + '%';
  document.querySelectorAll('.map-pin').forEach((pin) => {
    const era = pin.dataset.era;
    const range = eraRanges[era];
    const inRange = val >= range[0] - 200 && val <= range[1] + 200;
    pin.classList.toggle('active', inRange);
    pin.classList.toggle('dimmed', !inRange);
  });
  document.querySelectorAll('.era-marker').forEach((m) => {
    const era = m.dataset.era;
    const range = eraRanges[era];
    m.classList.toggle('lit', val >= range[0] - 100 && val <= range[1] + 100);
  });
}

function showMapInfo(era) {
  const info = eraInfo[era];
  document.getElementById('infoTitle').textContent = info.title;
  document.getElementById('infoDate').textContent = info.date;
  document.getElementById('infoDesc').textContent = info.desc;
  document.getElementById('infoGameBadge').textContent = 'Game: ' + info.game;
  document.getElementById('infoBtn').onclick = () => enterStory(era);
  document.getElementById('infoBtn').style.background = `var(--${era})`;
  document.getElementById('mapInfo').classList.add('visible');
  document.getElementById('timeSlider').value = eraYears[era];
  updateTimeSlider(eraYears[era]);
}

function hideMapInfo() {
  document.getElementById('mapInfo').classList.remove('visible');
}

function showScreen(id) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0, 0);
  if (id === 'eraSelect') hideMapInfo();
  if (id === 'storyScreen') {
    document.body.style.overflow = 'auto';
  } else {
    document.body.style.overflow = '';
  }
}

let currentEra = null;
let storyChoice = 1;
let gamePinTrigger = null;

function makeChoice(next) {
  storyChoice = next;
  document.querySelectorAll('#storyChoice .choice-btn').forEach((btn) => {
    btn.style.opacity = btn.dataset.next == next ? '1' : '0.4';
    btn.style.pointerEvents = 'none';
  });
}

function enterStory(era) {
  currentEra = era;
  storyChoice = 1;
  const data = storyData[era] || storyData.sparta;
  const color = `var(--${era})`;

  document.getElementById('storyEraBadge').textContent = eraInfo[era].title;
  document.getElementById('storyEraBadge').style.background = color;
  document.getElementById('storyEraBadge').style.color = 'var(--bg)';

  document.getElementById('storyIntro').innerHTML = `
    <div class="story-part">Part one</div>
    <div class="story-scene">${data.intro.scene}</div>
    <h2 class="story-title">${data.intro.title}</h2>
    <p class="story-text">${data.intro.text}</p>
    ${data.intro.dyk ? `<div class="dyk-card"><div class="dyk-icon">◆</div><div><div class="dyk-label">Did you know?</div><p>${data.intro.dyk}</p></div></div>` : ''}
  `;

  document.getElementById('storyChoice').innerHTML = `
    <div class="story-part">Choose your path</div>
    <div class="story-scene">Your fate</div>
    <h2 class="story-title">What will you be?</h2>
    <div class="choices">
      ${data.choices.map((c) => `<div class="choice-btn" data-next="${c.next}">
        <span class="choice-letter">${c.letter}</span>
        <div class="choice-content"><h4>${c.title}</h4><p>${c.desc}</p></div>
      </div>`).join('')}
    </div>
  `;

  // Attach choice listeners
  document.querySelectorAll('#storyChoice .choice-btn').forEach((btn) => {
    btn.addEventListener('click', () => makeChoice(parseInt(btn.dataset.next, 10)));
  });

  document.getElementById('storyNarrative').innerHTML = `
    <div class="story-part">Part two</div>
    <div class="story-scene">${data.narrative.scene}</div>
    <h2 class="story-title">${data.narrative.title}</h2>
    <p class="story-text">${data.narrative.text}</p>
    ${data.narrative.dyk ? `<div class="dyk-card"><div class="dyk-icon">◆</div><div><div class="dyk-label">Did you know?</div><p>${data.narrative.dyk}</p></div></div>` : ''}
  `;

  document.getElementById('storyGameHeader').innerHTML = `
    <div class="game-scene" style="color:${color}">${data.gameScene.scene}</div>
    <h3>${data.gameScene.title}</h3>
    <p>${data.gameScene.desc}</p>
  `;

  document.getElementById('storyGameArea').style.display = 'block';
  document.getElementById('storyGameArea').innerHTML = '';
  document.getElementById('gameContinue').classList.remove('show');

  const outcome = data.outcomes[storyChoice] || data.outcomes[1];
  document.getElementById('storyOutcome').innerHTML = `
    <div class="story-part">Part three</div>
    <div class="story-scene">Your life</div>
    <h2 class="story-title">${outcome.title}</h2>
    <p class="story-text">${outcome.text}</p>
    <div class="reflection"><div class="refl-label">Cross-cultural reflection</div><p class="refl-text">${outcome.reflection}</p></div>
    <div class="action-row">
      <a href="#" class="action-btn primary" id="btnTryAnother">Try another era</a>
      <a href="#" class="action-btn secondary" id="btnBackStart">Back to start</a>
    </div>
  `;

  document.getElementById('btnTryAnother').addEventListener('click', (e) => {
    e.preventDefault();
    showScreen('eraSelect');
  });
  document.getElementById('btnBackStart').addEventListener('click', (e) => {
    e.preventDefault();
    showScreen('hero');
  });

  showScreen('storyScreen');
  setupScrollReveals();
  initGameInStory(era);
}

function setupScrollReveals() {
  ScrollTrigger.getAll().forEach((t) => t.kill());
  gsap.utils.toArray('.story-section.reveal').forEach((sec) => {
    gsap.fromTo(sec, { opacity: 0, y: 50 }, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: { trigger: sec, start: 'top 85%', toggleActions: 'play none none none' }
    });
  });
  const gameSec = document.getElementById('storyGameSection');
  gamePinTrigger = ScrollTrigger.create({
    trigger: gameSec,
    start: 'top top',
    end: '+=100%',
    pin: true,
    pinSpacing: true
  });
}

function releaseGamePin() {
  if (gamePinTrigger) {
    gamePinTrigger.kill();
    gamePinTrigger = null;
  }
}

function onGameComplete(resultText) {
  document.getElementById('storyGameArea').style.display = 'none';
  document.getElementById('gameResultText').textContent = resultText;
  document.getElementById('gameContinue').classList.add('show');
  const continueBtn = document.getElementById('gameContinueBtn');
  continueBtn.onclick = null;
  continueBtn.onclick = () => {
    releaseGamePin();
    ScrollTrigger.getAll().forEach((t) => t.kill());
    document.getElementById('storyOutcome').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      gsap.fromTo(document.getElementById('storyOutcome'), { opacity: 0.7 }, { opacity: 1, duration: 0.5 });
    }, 400);
  };
}

function initGameInStory(era) {
  const container = document.getElementById('storyGameArea');
  const games = {
    sparta: () => {
      container.innerHTML = '<div class="endure-instruction">Click "Endure" to hold back the stress. Don\'t let the meter fill.</div><div class="endure-meter"><div class="endure-fill" id="spartaMeter"></div></div><button class="endure-btn" id="spartaBtn">Endure</button><div class="timer-display" id="spartaTimer">10s</div>';
      let meter = 0;
      let timeLeft = 10;
      const meterEl = document.getElementById('spartaMeter');
      const iv = setInterval(() => {
        meter = Math.min(100, meter + 2);
        meterEl.style.width = meter + '%';
        meterEl.classList.toggle('danger', meter > 70);
        if (meter >= 100) {
          clearInterval(iv);
          onGameComplete("You broke. In Sparta, boys who showed weakness lost their citizenship. Stoicism wasn't natural — it was enforced.");
        }
      }, 200);
      const timerInt = setInterval(() => {
        timeLeft -= 1;
        document.getElementById('spartaTimer').textContent = timeLeft + 's';
      }, 1000);
      setTimeout(() => {
        clearInterval(iv);
        onGameComplete("You endured. Spartan masculinity required 23 years of training. Not nature. Engineering.");
      }, 10000);
      document.getElementById('spartaBtn').onclick = () => {
        meter = Math.max(0, meter - 12);
        meterEl.style.width = meter + '%';
      };
    },
    athens: () => {
      const qs = [
        { q: 'Who may speak in the Athenian Assembly?', opts: ['A free adult male citizen', 'A wealthy woman', 'An educated metic', 'A priestess'], c: 0 },
        { q: 'Who participates in the Symposium?', opts: ['Men and wives', 'Men only', 'Women and attendants', 'Anyone'], c: 1 }
      ];
      let qi = 0;
      let score = 0;
      const render = () => {
        const q = qs[qi];
        container.innerHTML = `<div style="text-align:center;margin-bottom:16px">${q.q}</div><div class="agora-options">${q.opts.map((o, i) => `<div class="agora-option" data-i="${i}">${o}</div>`).join('')}</div>`;
        container.querySelectorAll('.agora-option').forEach((el) => {
          el.onclick = () => {
            const i = parseInt(el.dataset.i, 10);
            el.classList.add(i === q.c ? 'correct' : 'wrong');
            if (i === q.c) score += 1;
            container.querySelectorAll('.agora-option').forEach((o) => { o.style.pointerEvents = 'none'; });
            setTimeout(() => {
              qi += 1;
              if (qi >= qs.length) {
                onGameComplete(score === qs.length ? 'You know the rules. In Athens, democracy meant freedom for about 10% of the population.' : 'In Athens, only free adult men could speak publicly. Same city as Sparta — completely different rules.');
              } else {
                render();
              }
            }, 800);
          };
        });
      };
      render();
    },
    viking: () => {
      const v = { line: "The warrior's blade and the poet's ___ both earn glory.", choices: ['word', 'song', 'tongue', 'verse'], correct: 2 };
      container.innerHTML = `<div class="poem-line">${v.line.replace('___', '<span class="poem-blank" id="vb">___</span>')}</div><div class="poem-choices">${v.choices.map((c, i) => `<span class="poem-choice" data-i="${i}">${c}</span>`).join('')}</div>`;
      container.querySelectorAll('.poem-choice').forEach((el) => {
        el.onclick = () => {
          const i = parseInt(el.dataset.i, 10);
          el.classList.add('used');
          document.getElementById('vb').textContent = v.choices[i];
          document.getElementById('vb').style.borderBottom = 'none';
          container.querySelectorAll('.poem-choice').forEach((o) => { o.style.pointerEvents = 'none'; });
          setTimeout(() => {
            onGameComplete(i === v.correct ? "In Viking Scandinavia, a man who composed poetry was as honored as one who won battles. Art wasn't 'soft' — it was divine." : "Among Vikings, skalds held real power. Odin was god of war AND poetry.");
          }, 1000);
        };
      });
    },
    igbo: () => {
      const items = [{ name: 'Yams (bundle)', prices: [8, 12, 25], correct: 1 }, { name: 'Palm wine (jar)', prices: [2, 5, 15], correct: 1 }];
      let i = 0;
      const render = () => {
        const it = items[i];
        container.innerHTML = `<div style="margin-bottom:12px">Fair price for <strong>${it.name}</strong>?</div><div class="market-items">${it.prices.map((p, j) => `<div class="market-item" data-i="${j}">${p} cowries</div>`).join('')}</div>`;
        container.querySelectorAll('.market-item').forEach((el) => {
          el.onclick = () => {
            const j = parseInt(el.dataset.i, 10);
            if (j === it.correct) { /* score */ }
            el.classList.add('selected');
            container.querySelectorAll('.market-item').forEach((o) => { o.style.pointerEvents = 'none'; });
            setTimeout(() => {
              i += 1;
              if (i >= items.length) {
                onGameComplete("The Igbo marketplace was women's space. Women set prices and accumulated wealth separately from their husbands.");
              } else {
                render();
              }
            }, 800);
          };
        });
      };
      render();
    },
    machismo: () => {
      container.innerHTML = '<div class="endure-instruction">Tap to suppress. Don\'t let the meter fill — machismo demands you never show weakness.</div><div class="suppress-meter"><div class="suppress-fill" id="machMeter"></div></div><button class="suppress-btn" id="machBtn">Suppress</button><div class="timer-display" id="machTimer">10s</div>';
      let meter = 0;
      let timeLeft = 10;
      const meterEl = document.getElementById('machMeter');
      const iv = setInterval(() => {
        meter = Math.min(100, meter + 3);
        meterEl.style.width = meter + '%';
        if (meter >= 100) {
          clearInterval(iv);
          onGameComplete("You couldn't hold it in. Machismo made emotional expression impossible. The 'strong man' was often the most fragile.");
        }
      }, 150);
      const ti = setInterval(() => {
        timeLeft -= 1;
        document.getElementById('machTimer').textContent = timeLeft + 's';
        if (timeLeft <= 0) {
          clearInterval(ti);
          clearInterval(iv);
          onGameComplete("You survived 10 seconds. Machismo demands a lifetime. The cost of performing strength is losing the ability to be human.");
        }
      }, 1000);
      document.getElementById('machBtn').onclick = () => {
        meter = Math.max(0, meter - 8);
        meterEl.style.width = meter + '%';
      };
    },
    fifties: () => {
      container.innerHTML = '<div class="bank-form"><label>Full name</label><input type="text" placeholder="Jane Smith"><label>Occupation</label><input type="text" placeholder="Teacher"><div class="bank-error" id="bankErr">A husband\'s or father\'s signature is required.</div><div class="submit-row"><button class="game-continue-btn" id="bankSubmit">Open account</button></div></div>';
      document.getElementById('bankSubmit').onclick = () => {
        document.getElementById('bankErr').classList.add('show');
        setTimeout(() => onGameComplete("Until the 1970s, American women couldn't open a bank account without a male co-signer. You — in the richest country on Earth — needed your husband's permission."), 1500);
      };
    },
    hijra: () => {
      container.innerHTML = '<div style="text-align:center;margin-bottom:16px">Click the bridge to guide the hijra between men\'s and women\'s spaces</div><div style="display:flex;gap:24px;justify-content:center;align-items:center;flex-wrap:wrap"><div style="padding:20px;border:2px solid var(--athens);border-radius:8px;font-size:12px">Men\'s Court</div><div style="width:60px;height:4px;background:var(--card-border);position:relative;cursor:pointer" id="bridgePath"><div style="position:absolute;left:0;top:-8px;width:20px;height:20px;background:var(--hijra);border-radius:50%;transition:left .3s" id="hijraDot"></div></div><div style="padding:20px;border:2px solid var(--fifties);border-radius:8px;font-size:12px">Zenana</div></div>';
      let pos = 0;
      document.getElementById('bridgePath').onclick = () => {
        pos = pos === 0 ? 1 : 0;
        document.getElementById('hijraDot').style.left = pos === 1 ? 'calc(100% - 20px)' : '0';
        if (pos === 1) {
          setTimeout(() => onGameComplete("Hijra could move freely between men's and women's spaces — trusted because they stood outside gender competition."), 600);
        }
      };
    },
    mosuo: () => {
      const visitors = ['The devoted uncle', 'The visiting partner', 'Your brother'];
      container.innerHTML = '<div style="margin-bottom:16px">As a Mosuo woman, you choose who may visit tonight.</div><div class="door-row" id="doorRow"></div>';
      visitors.forEach((v) => {
        const d = document.createElement('div');
        d.className = 'door-visitor';
        d.textContent = v;
        d.onclick = () => {
          document.querySelectorAll('.door-visitor').forEach((x) => x.classList.remove('chosen'));
          d.classList.add('chosen');
          setTimeout(() => onGameComplete("Mosuo women had complete sexual autonomy. 'Walking marriage' meant: your door, your rules."), 2000);
        };
        document.getElementById('doorRow').appendChild(d);
      });
    },
    bugis: () => {
      container.innerHTML = '<div style="text-align:center;margin-bottom:16px">Drag each to its gender role</div><div class="gender-sort"><div class="gender-item" data-i="0" draggable="true">Biological male, runs household, married to a man</div><div class="gender-item" data-i="1" draggable="true">Biological female, takes masculine roles</div><div class="gender-item" data-i="2" draggable="true">Transcends all gender — priestly caste</div></div><div class="gender-zones"><div class="gender-zone" data-zone="calabai"><span style="font-size:11px;color:var(--muted)">calabai</span></div><div class="gender-zone" data-zone="calalai"><span style="font-size:11px;color:var(--muted)">calalai</span></div><div class="gender-zone" data-zone="bissu"><span style="font-size:11px;color:var(--muted)">bissu</span></div></div>';
      let drops = 0;
      container.querySelectorAll('.gender-item').forEach((el) => {
        el.ondragstart = (e) => e.dataTransfer.setData('i', el.dataset.i);
      });
      container.querySelectorAll('.gender-zone').forEach((zone) => {
        zone.ondragover = (e) => { e.preventDefault(); zone.classList.add('drag-over'); };
        zone.ondragleave = () => zone.classList.remove('drag-over');
        zone.ondrop = (e) => {
          e.preventDefault();
          zone.classList.remove('drag-over');
          const i = e.dataTransfer.getData('i');
          const item = container.querySelector(`[data-i="${i}"]`);
          if (item && item.classList.contains('gender-item')) {
            zone.appendChild(item);
            item.draggable = false;
            drops += 1;
          }
          if (drops >= 3) {
            onGameComplete('The Bugis recognize five genders. Gender was a role determined by who you became, not your body.');
          }
        };
      });
    },
    edo: () => {
      const items = ['Silk robe', 'Topknot hairstyle', 'Poetry', 'Makeup', 'Sword'];
      let order = [0, 1, 2, 3, 4];
      const render = () => {
        container.innerHTML = '<div style="margin-bottom:16px">Rank by importance (click to move up)</div><div id="edoList"></div><button class="game-continue-btn" id="edoSubmit" style="margin-top:20px">Check</button>';
        const list = document.getElementById('edoList');
        list.innerHTML = order.map((idx, i) => `<div class="gender-item" style="cursor:pointer" data-idx="${i}">${i + 1}. ${items[idx]}</div>`).join('');
        list.querySelectorAll('[data-idx]').forEach((el) => {
          el.onclick = () => {
            const idx = parseInt(el.dataset.idx, 10);
            if (idx > 0) {
              [order[idx - 1], order[idx]] = [order[idx], order[idx - 1]];
              render();
            }
          };
        });
        document.getElementById('edoSubmit').onclick = () => onGameComplete("In Edo Japan, men spent hours on grooming and silk. Aesthetic refinement was a masculine virtue — the opposite of modern Western 'real men.'");
      };
      render();
    },
    weimar: () => {
      container.innerHTML = '<div class="timer-display" id="weimarTimer">14</div><div style="text-align:center;margin-bottom:16px">Each year of freedom. Click to experience it.</div><button class="endure-btn" id="weimarBtn">Experience a year</button><div style="text-align:center;margin-top:16px;font-size:12px;color:var(--muted)" id="weimarCount">0 years</div>';
      let count = 0;
      let years = 14;
      const tick = setInterval(() => {
        years -= 1;
        document.getElementById('weimarTimer').textContent = years;
        if (years <= 0) {
          clearInterval(tick);
          onGameComplete("1933. The Nazis take power. Weimar's gender freedom lasted 14 years. Freedom requires defense.");
        }
      }, 1500);
      document.getElementById('weimarBtn').onclick = () => {
        count += 1;
        document.getElementById('weimarCount').textContent = count + ' years experienced';
      };
    }
  };

  if (games[era]) {
    games[era]();
  } else {
    container.innerHTML = `<p style="text-align:center;color:var(--muted);padding:40px">Experience ${eraInfo[era].title}. Scroll down or click Continue.</p>`;
    setTimeout(() => onGameComplete(`You've entered the world of ${eraInfo[era].title}.`), 1200);
  }
}

// ——— Init ———
document.getElementById('btnStart').addEventListener('click', () => showScreen('eraSelect'));

document.getElementById('storyBack').addEventListener('click', (e) => {
  e.preventDefault();
  showScreen('eraSelect');
});

document.getElementById('infoClose').addEventListener('click', hideMapInfo);

const timeSlider = document.getElementById('timeSlider');
timeSlider.addEventListener('input', (e) => updateTimeSlider(e.target.value));
updateTimeSlider(timeSlider.value);

document.querySelectorAll('.map-pin').forEach((pin) => {
  pin.addEventListener('click', () => showMapInfo(pin.dataset.era));
});

document.querySelectorAll('.era-marker').forEach((m) => {
  m.addEventListener('click', () => showMapInfo(m.dataset.era));
});
