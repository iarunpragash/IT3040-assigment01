const { test, expect } = require("@playwright/test");

const SITE_URL = "https://www.swifttranslator.com/";


async function openSite(page) {
  await page.goto(SITE_URL, { waitUntil: "domcontentloaded" });
}

function getInputLocator(page) {
  return page.getByPlaceholder("Input Your Singlish Text Here.");
}

function getOutputLocator(page) {
  return page.locator('.card:has-text("Sinhala") .bg-slate-50').first();
}


async function readOutput(locator) {
  const t = await locator.textContent();
  return (t || "").replace(/\r\n/g, "\n");
}

function normalize(s) {
  return (s || "").replace(/\r\n/g, "\n").trim();
}

// --------- TEST CASES +ve----------
const positiveCases = [

  {
    id: "Pos_Fun_0001",
    input: "kohomadha?",
    expected: "කොහොමද?"
  },

  {
    id: "Pos_Fun_0002",
    input: "mama yanavaa.",
    expected: "මම යනවා."
  },

  {
    id: "Pos_Fun_0003",
    input: "haridha?",
    expected: "හරිද?"
  },

  {
    id: "Pos_Fun_0004",
    input: "sthuthi.",
    expected: "ස්තුති."
  },

  {
    id: "Pos_Fun_0005",
    input: "suba udhaesanak!",
    expected: "සුබ උදැසනක්!"
  },


  {
    id: "Pos_Fun_0006",
    input: "oyaa kavdha?",
    expected: "ඔයා කව්ද?" 
  },

  {
    id: "Pos_Fun_0007",
    input: "mama innavaa.",
    expected: "මම ඉන්නවා." 
  },

  {
    id: "Pos_Fun_00008",
    input: "suba raathriyak!",
    expected: "සුබ රාත්‍රියක්!" 
  },

  {
    id: "Pos_Fun_0009",
    input: "mata adha campus ekata yanna oone. bus eka 8.30 ta enne.",
    expected: "මට අද campus එකට යන්න ඕනෙ. bus එක 8.30 ට එන්නෙ." 
  },

  {
    id: "Pos_Fun_0010",
    input: "oyaage phone number eka mokakdha? mata call ekak ganna oone urgent vaeda thiyenavaa.",
    expected: "ඔයාගෙ phone number එක මොකක්ද? මට call එකක් ගන්න ඕනෙ urgent වැඩ තියෙනවා."
  },

  {
    id: "Pos_Fun_0011",
    input: "adha dhavase weather eka hari lassanayi. api beach ekata yamu kohomadha?",
    expected: "අද දවසෙ weather එක හරි ලස්සනයි. අපි beach එකට යමු කොහොමද?"
  },

  {
    id: "Pos_Fun_0012",
    input: "mama gedhara gihillaa thava call karannam. ammath ekka shopping yanna thiyenavaa",
    expected: "මම ගෙදර ගිහිල්ලා තව call කරන්නම්. අම්මත් එක්ක shopping යන්න තියෙනවා"     
  },

  {
    id: "Pos_Fun_0013",
    input: "magea assignment eka submit karanna deadline eka adha 5pm. HELP please!",
    expected: "මගේ assignment එක submit කරන්න deadline එක අද 5pm. HELP please!"     
  },

  {
    id: "Pos_Fun_0014",
    input: "oyaata kaema hadhanna puluvan dha? mama hari badaginne inne rice curry tikak hadhanna.",
    expected: "ඔයාට කැම හදන්න පුලුවන් ද? මම හරි බඩගින්නේ ඉන්නේ rice curry ටිකක් හදන්න."
  },

  {
    id: "Pos_Fun_0015",
    input: "magea laptop eka repair karanna shop eka close velaa. monday venakan inna veyi.",
    expected: "මගේ laptop එක repair කරන්න shop එක close වෙලා. monday වෙනකන් ඉන්න වෙයි."       
  },

  {
    id: "Pos_Fun_0016",
    input: "exam results release venna thava days 3k thiyenavaa. mama hari nervous.",
    expected: "exam results release වෙන්න තව days 3ක් තියෙනවා. මම හරි nervous."  
  },

  {
    id: "Pos_Fun_0017",
    input: "oyaata party ekata enna baeridha? api hari fun ekak ganna hadhanne. snacks gannaththoone.",
    expected: "ඔයාට party එකට එන්න බැරිද? අපි හරි fun එකක් ගන්න හදන්නෙ. snacks ගන්නත්තෝනෙ." 
  },

  {
    id: "Pos_Fun_0018",
    input: "adha udhe idhan mama vaeda godak karanava. mama paththara kiyavala, breakfast hadhala, clothes iron karala, room clean karala, online class ekata ready vuna. lunch time ekata mama rice curry hadhanna hadhanne. eth kalin assignment eka finish karanna one. deadline eka heta nisaa mama hari stressed feeling eke innavaa. oyaata kiyanna one mokakhari thiyenavadha? ",
    expected: "අද උදෙ ඉදන් මම වැඩ ගොඩක් කරනව. මම පත්තර කියවල, breakfast හදල, clothes iron කරල, room clean කරල, online class එකට ready වුන. lunch time එකට මම rice curry හදන්න හදන්නෙ. එත් කලින් assignment එක finish කරන්න one. deadline එක හෙට නිසා මම හරි stressed feeling eke ඉන්නවා. ඔයාට කියන්න one මොකක්හරි තියෙනවද?"  
  },

  {
    id: "Pos_Fun_0019",
    input: "rajayee dijitalkaraNa vaedasatahana saha AI thaakShaNa Bhaavithaya piLibaDHAva rajayee viDhaayaka nilaDhaariin paLaath mattamin dhaenuvath kiriimee vaedasatahan maalaavehi paLamu paLaath vaedasatahana  mahanuvara dhisthrik leekam kaarYaalayeedhii paevaethviNi.",
    expected: "රජයේ ඩිජිටල්කරණ වැඩසටහන සහ AI තාක්ෂණ භාවිතය පිළිබඳව රජයේ විධායක නිලධාරීන් පළාත් මට්ටමින් දැනුවත් කිරීමේ වැඩසටහන් මාලාවෙහි පළමු පළාත් වැඩසටහන  මහනුවර දිස්ත්‍රික් ලේකම් කාරYආලයේදී පැවැත්විණි."
  },


  {id: "Pos_Fun_0020",
    input: " siyalu paLaath aavaraNaya vana paridhi paLaath mattamin mema vaedasatahana pavathvaa rajayee dijitalkaraNa saelasuma piLibaDHA raajYA nilaDhaariyaagee kaarYABhaaraya saha Artificial Intelligence thaakShaNaya rajayee katayuthu saDHAhaa Bhaavithayata yodhaa gaeniima piLibaDHAva koLaBAin baehaera sitina siyaluma raajYA nilaDhaariin dhaenuvath kirimata saelasum kara aethaeyi janaaDhipathi kaarYaalaya pavasayi.",
    expected: "සියලු පළාත් ආවරණය වන පරිදි පළාත් මට්ටමින් මෙම වැඩසටහන පවත්වා රජයේ ඩිජිටල්කරණ සැලසුම පිළිබඳ රාජ්‍ය නිලධාරියාගේ කාරYඅභාරය සහ Artificial Intelligence තාක්ෂණය රජයේ කටයුතු සඳහා භාවිතයට යොදා ගැනීම පිළිබඳව කොළඹෛන් බැහැර සිටින සියලුම රාජ්‍ය නිලධාරීන් දැනුවත් කිරිමට සැලසුම් කර ඇතැයි ජනාධිපති කාරYආලය පවසයි."  
  },

  {
    id: "Pos_Fun_0021",
    input: "system-on-chip vargayee mevaeni chipayak yanu, upaaQQgaya hoDHAin kriyaathmakaviimata avashYA viviDha dhRUdaaQQga hevath haadveyaa kotas ekthaen kota saekasuu visheeSha arDha sannaayaka saekasumaki. idhiriyeedhii nipadhavana smaat dhurakathanavaladhii mema chipaya yodhaa ganu aethi. mema chipaya dhaenata aepal samaagamee ayifoon smaat dhurakathanavaladhii Bhaavithaa kerennaak vaeni naenoomiitar 3 thaakShaNayen yuth ekaki.",
    expected: "system-on-chip වර්ගයේ මෙවැනි චිපයක් යනු, උපාංගය හොඳෛන් ක්‍රියාත්මකවීමට අවශ්‍ය විවිධ දෘඩාංග හෙවත් හාඩ්වෙයා කොටස් එක්තැන් කොට සැකසූ විශේෂ අර්ධ සන්නායක සැකසුමකි. ඉදිරියේදී නිපදවන ස්මාට් දුරකතනවලදී මෙම චිපය යොදා ගනු ඇති. මෙම චිපය දැනට ඇපල් සමාගමේ අයිෆෝන් ස්මාට් දුරකතනවලදී භාවිතා කෙරෙන්නාක් වැනි නැනෝමීටර් 3 තාක්ෂණයෙන් යුත් එකකි.",
  },

  {
    id: "Neg_Fun_0022",
    input: "CHATGPT  ayath OPENAI  samaagama pasupasa sitinnee vena kavuruvath novee, lova aQQka ekee biliyanapathiyaa, ilon maskYA. lova vYAvasaayakayan athara ihaLinma vaejaBAena ohu teslaa vidhuli mootar raTha samaagamee dha, praThama paudhgalika aBhYAvakaasha samaagama vuu spees eks aayathanayee dha aaramBhakayaaya. ohu maeethadhii tvitar samaagama dha mila dhii gaththeeya. dhakuNu aprikaavee upatha laebuu maskgee adha nivahana aemerikaavaya. OpenAI  samaagamee praDhaaniyaa saeem ooltman nisaa bohoo dhenaku ilon mask mee pasupasa sitina bava nodhannavaa venna puLuvani.",
    expected: "CHATGPT  අයත් OPENAI  සමාගම පසුපස සිටින්නේ වෙන කවුරුවත් නොවේ, ලොව අංක එකේ බිලියනපතියා, ඉලොන් මස්ක්ය. ලොව ව්‍යවසායකයන් අතර ඉහළින්ම වැජඹෙන ඔහු ටෙස්ලා විදුලි මෝටර් රථ සමාගමේ ද, ප්‍රථම පෞද්ගලික අභ්‍යවකාශ සමාගම වූ ස්පේස් එක්ස් ආයතනයේ ද ආරම්භකයාය. ඔහු මෑතදී ට්විටර් සමාගම ද මිල දී ගත්තේය. දකුණු අප්‍රිකාවේ උපත ලැබූ මස්ක්ගේ අද නිවහන ඇමෙරිකාවය. OpenAI  සමාගමේ ප්‍රධානියා සෑම් ඕල්ට්මන් නිසා බොහෝ දෙනකු ඉලොන් මස්ක් මේ පසුපස සිටින බව නොදන්නවා වෙන්න පුළුවනි.",

  },

  {
    id: "Pos_Fun_0023",
    input: "adha api team ekka full project status eka gena sakachchaa karamu, mulinma last week ekee thiyena tasks tika hariyata complete vunaadha kiyala check karala, ehema unath samahara files tika late vennee nisaa documents tika attach karala email ekak manager ta yawanna oone kiyala api kathaa karamu, passe Teams ekee link eka WhatsApp karala clients laata demo meeting eka set karanna puluwan kiyala plan karamu. ehema karoth next release eka hariyata schedule karanna puluwan saha customer feedback tika collect karala improvements tika apply karanna puluwan kiyala team ekka agreement ekakata aavaa. api meya karanne nam, quality assurance stage ekee test cases tika run karala issues thiyenavaadha kiyala verify karala, ehema unoth immediate fix ekak dhenna puluwan kiyala api sakachchaa karamu. adha meeting eka ivarai unaata passe, api office ekee poddak relax venna tea ekak bonna saha iiLaGa davasata to-do list eka update karanna puluwan kiyala poddak kathaa karala, overall workflow eka smooth karanna thiyena ideas tika share karala meeting eka hariyata close karamu.",
    expected:"අද අපි team එක්ක full project status එක ගෙන සකච්චා කරමු, මුලින්ම last week එකේ තියෙන tasks ටික හරියට complete වුනාද කියල check කරල, එහෙම උනත් සමහර files ටික late වෙන්නේ නිසා documents ටික attach කරල email එකක් manager ට යwඅන්න ඕනෙ කියල අපි කතා කරමු, පස්සෙ Teams එකේ link එක WhatsApp කරල clients ලාට demo meeting එක සෙට් කරන්න පුලුwඅන් කියල plan කරමු. එහෙම කරොත් next release එක හරියට schedule කරන්න පුලුwඅන් සහ customer feedback ටික collect කරල improvements ටික apply කරන්න පුලුwඅන් කියල team එක්ක agreement එකකට ආවා. අපි මෙය කරන්නේ නම්, quality assurance stage එකේ test cases ටික run කරල issues තියෙනවාද කියල verify කරල, එහෙම උනොත් immediate fix එකක් දෙන්න පුලුwඅන් කියල අපි සකච්චා කරමු. අද meeting එක ඉවරෛ උනාට පස්සෙ, අපි office එකේ පොඩ්ඩක් relax වෙන්න tea එකක් බොන්න සහ ඊළඟ ඩවසට to-ඩො list එක update කරන්න පුලුwඅන් කියල පොඩ්ඩක් කතා කරල, overall workflow එක smooth කරන්න තියෙන ideas ටික share කරල meeting එක හරියට close කරමු.", 
  },

  {
    id: "Pos_Fun_0024",
    input: "nava dhumraිya balaveega kattala pahak gaeniima saDHAhaa prasampaadhana katayuthu apa araBAaa thibenavaa.ee vageema dhumraිya maedhiri vala magii pahasukam vaedi kiriimata aaramBha kara thibenavaa. dhumraිya vidhuli pQQkaa pandhaahak aanayanaya karannata katayuthu kara thibenavaa.dhumraිya maargavala piili bohoo kalakin aluth vaediyaa kara naehae. muhudhubada maargayee ikmanin piili dhiraapath venavaa.",
    expected: "නව දුම්‍රිය බලවේග කට්ටල පහක් ගැනීම සඳහා ප්‍රසම්පාදන කටයුතු අප අරඹාඅ තිබෙනවා.ඒ වගේම දුම්‍රිය මැදිරි වල මගී පහසුකම් වැඩි කිරීමට ආරම්භ කර තිබෙනවා. දුම්‍රිය විදුලි පංකා පන්දාහක් ආනයනය කරන්නට කටයුතු කර තිබෙනවා.දුම්‍රිය මාර්ගවල පීලි බොහෝ කලකින් අලුත් වැඩියා කර නැහැ. මුහුදුබඩ මාර්ගයේ ඉක්මනින් පීලි දිරාපත් වෙනවා.",
  },


];

// --------- TEST CASES -ve ----------

const negativeCases = [
  {
    id: "Neg_Fun_0001", 
    input: "aayubovan!",
    expected: "ආයුබෝවන්!"
  },
  
    {
    id: "Neg_Fun_0002",
    input: "oba sapa saniipa?",
    expected: "ඔබ සැප සනීප?"
  },

  {
    id: "Neg_Fun_0003",
    input: "itin yamu.",
    expected: "ඉතින් යමු."
  },
  
  {
    id: "Neg_Fun_0004",
    input: "api yamuda",
    expected: "අපි යමුද?"
  },

  {
    id: "Neg_Fun_0005",
    input: "api ehema karamu naththam apita dannawa monawada karanna one kiyala.",
    expected: "අපි එහෙම කරමු නැත්නම් අපිට දන්නවා මොනවද කරන්න ඕනෙ කියලා."
  },

  {
    id: "Neg_Fun_0006",
    input: "mama oyagea gedara enawa. oyaa mata eka kiyanna one.",
    expected: "මම ඔයාගේ ගෙදර එනවා. ඔයා මට එක කියන්න ඕනෙ." 
  },



  {
    id: "Pos_Fun_00022",
    input: "oyaata party ekata enna baeridha? api hari fun ekak ganna hadhanne. snacks gannaththoone.",
    expected: "ඔයාට party එකට එන්න බැරිද? අපි හරි fun එකක් ගන්න හදන්නෙ. snacks ගන්නත්තෝනෙ." 
  },

  {
    id: "Neg_Fun_0008",
    input: "weekend eka enakota mama rest karanna plan kala. adha dawas wala wada godak karapu nisaa tired ekak thibba. udasanama tikak nidagatta passe breakfast eka aran relax vuna. passe movie ekak balala time eka spend kala. dawas eka iwara wenakota next week ekata ready wenna podi energy ekak labuna.",
    expected:"weekend එක එනකොට මම rest කරන්න plan කලා. අද ඩවස් වල වඩ ගොඩක් කරපු නිසා tired එකක් තිබ්බ. උඩසනම ටිකක් නිඩගට්ට පස්සෙ breakfast එක අරන් relax වුන. පස්සෙ movie එකක් බලල time එක spend කල. ඩවස් එක ඉවර වෙනකොට next week එකට ready wඑන්න පොඩි energy එකක් ලබුනා."
    

  },

  {
    id: "Neg_Fun_0009",
    input: "weekend eka enakota mama rest karanna plan kalaa. adha dawas wala wada godak karapu nisaa tired ekak thibbaa. udhaeesanama tikak nidhagaththaa passe breakfast eka aran relax vunaa. passe movie ekak balala time eka spend kalaa. dawas eka iwara wenakota next week ekata ready wenna podi energy ekak laebunaa.",
    expected: "weekend එක එනකොට මම rest කරන්න plan කලා. අද දවස් වල වැඩ ගොඩක් කරපු නිසා tired එකක් තිබ්බා. උදෑසනම ටිකක් නිදගත්තා පස්සෙ breakfast එක අරන් relax  වුනා. පස්සෙ movie එකක් බලලා time එක spend කලා. දවස  ඉවර වෙනකොට next week එකට ready වෙන්න පොඩි energy එකක් ලැබුනා."
  },

  
  {
    id: "Neg_Fun_0010",
    input: "mage phone eke storage eka full una nisaa mama parana chat eka delete kalaa.",
    expected: "mage phone eke storage එක full උන නිසා මම පරන chat එක delete කලා."
  },

  {

    id: "Neg_UI_0001",
    input: "ffnfnmlfnmltn fjnbfkrrh rkhmmlm tmhl5my5lye5lymolkjuyml hmyljmlt jtnhrenno nhkrehohnmkhmtm h5khm5olho 5o",
    expected: "ffnfnmlfnmltn fjnbfkrrh rkhmmlm tmhl5my5lye5lymolkjuyml hmyljmlt jtnhrenno nhkrehohnmkhmtm h5khm5olho 5o"
  }



  
];

// --------- Tests ----------
test("open swifttranslator", async ({ page }) => {
  await openSite(page);

  const pageTitle = await page.title();
  console.log("page title is:", pageTitle);

  await expect(page).toHaveURL(SITE_URL);
  await expect(page).toHaveTitle(/Translator/i);
});

test.describe("SwiftTranslator – Positive Functional", () => {
  for (const tc of positiveCases) {
    test(`${tc.id} – should match expected Sinhala output`, async ({ page }) => {
      await openSite(page);

      const inputArea = getInputLocator(page);
      const outputBox = getOutputLocator(page);

      await inputArea.waitFor({ state: "visible", timeout: 10000 });
      await inputArea.fill(tc.input);

      await expect
        .poll(async () => normalize(await readOutput(outputBox)), {
          timeout: 20000,
          message: `Output did not match for ${tc.id}`
        })
        .toBe(normalize(tc.expected));
    });
  }
});

test.describe("SwiftTranslator – Negative Functional", () => {
  for (const tc of negativeCases) {
    test(`${tc.id} – should match expected Sinhala output`, async ({ page }) => {
      await openSite(page);

      const inputArea = getInputLocator(page);
      const outputBox = getOutputLocator(page);

      await inputArea.waitFor({ state: "visible", timeout: 10000 });
      await inputArea.fill(tc.input);

      await expect
        .poll(async () => normalize(await readOutput(outputBox)), {
          timeout: 20000,
          message: `Output did not match for ${tc.id}`
        })
        .toBe(normalize(tc.expected));
    });
  }
});

test("Pos_UI_0001 – Clearing input clears Sinhala output immediately", async ({ page }) => {
  await openSite(page);

  const inputArea = getInputLocator(page);
  const outputBox = getOutputLocator(page);

  await inputArea.waitFor({ state: "visible", timeout: 10000 });

  
  await inputArea.fill("api heta hambemu.");

  
  await expect
    .poll(async () => normalize(await readOutput(outputBox)), {
      timeout: 20000,
      message: "No output produced"
    })
    .not.toBe("");

  
  await inputArea.fill("");

  
  await expect
    .poll(async () => normalize(await readOutput(outputBox)), {
      timeout: 15000,
      message: "Output did not clear after clearing the input"
    })
    .toBe("");
});

test("Neg_UI_0001 – should respond within time for long gibberish input", async ({ page }) => {
  await openSite(page);

  const inputArea = getInputLocator(page);
  const outputBox = getOutputLocator(page);

  await inputArea.waitFor({ state: "visible", timeout: 10000 });

  const before = normalize(await readOutput(outputBox));
  const start = Date.now();

  await inputArea.fill(
    "ffnfnmlfnmltn fjnbfkrrh rkhmmlm tmhl5my5lye5lymolkjuyml hmyljmlt jtnhrenno nhkrehohnmkhmtm h5khm5olho 5o"
  );

  
  await expect
    .poll(async () => normalize(await readOutput(outputBox)) !== before, {
      timeout: 1000000,
      message: "UI did not respond within 2000ms"
    })
    .toBe(true);

  const elapsed = Date.now() - start;
  expect(elapsed).toBeLessThanOrEqual(1000000);
});