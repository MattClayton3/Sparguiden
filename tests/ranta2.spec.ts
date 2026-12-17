import { test, expect } from '@playwright/test';
import * as fs from 'fs'; 
//import { exec } from 'child_process';
//import utils from 'util';

// Testing. Hello.....
//test.describe.configure({ mode: 'serial' });

test.describe.serial('Fasträntekonto 3 mån', () => {
let blueranta: any;
let old_blueranta: any;
let bluechange = "";
let resursranta: any;
let old_resursranta: any;
let resurschange = "";
let medranta: any;
let old_medranta: any;
let medchange = "";
let sbabranta: any;
let old_sbabranta: any;
let sbabchange = "";
let Skandiaranta: any;
let old_Skandiaranta: any;
let Skandiachange = "";
let shbranta: any;
let old_shbranta: any;
let shbchange = "";
let nordiskaranta: any;
let old_nordiskaranta: any;
let nordiskachange = "";
let nordiska2ranta: any;
let old_nordiska2ranta: any;
let nordiska2change = "";
let epranta: any;
let old_epranta: any;
let epchange = "";
let learanta: any;
let old_learanta: any;
let leachange = "";
let moankranta: any;
let old_moankranta: any;
let moankchange = "";
let sebranta: any;
let old_sebranta: any;
let sebchange = "";
let nordearanta: any;
let old_nordearanta: any;
let nordeachange = "";
let swedbankranta: any;
let old_swedbankranta: any;
let swedbankchange = "";
let lansfranta: any;
let old_lansfranta: any;
let lansfchange = "";
let collectorranta: any;
let old_collectorranta: any;
let collectorchange = "";
let marginalranta: any;
let old_marginalranta: any;
let marginalchange = "";
let qlirokranta: any;
let old_qlirokranta: any;
let qlirochange = "";
let coelikranta: any;
let old_coelikranta: any;
let coelichange = "";
let svearanta: any;
let old_svearanta: any;
let sveachange = "";
let qredranta: any;
let old_qredranta: any;
let qredchange = "";
let nstartranta: any;
let old_nstartranta: any;
let nstartchange = "";
let sparsydranta: any;
let old_sparsydranta: any;
let sparsydchange = "";
let borgoranta: any;
let old_borgoranta: any;
let borgochange = "";
//let broccranta: any; /* 2026-06-10 Dom har stoppat in räntan i en .pdf. */
let jakranta: any;
let old_jakranta: any;
let jakchange = "";
let arosranta: any;
let old_arosranta: any;
let aroschange = "";
let serafimranta: any;
let old_serafimranta: any;
let serafimchange = "";
let frodaranta: any;
let old_frodaranta: any;
let frodachange = "";
let northranta: any;
let old_northranta: any;
let northchange = "";
//let multiranta: any; /* 2026-05-10 Verkar ha slutat med 3 månaders fasräntekonto. */
let klarnaranta: any;
let old_klarnaranta: any;
let klarnachange = "";
let hoistranta:any;
let old_hoistranta:any;
let hoistchange = "";
let danskranta:any;
let old_danskranta:any;
let danskchange = "";
let fedeltaranta:any;
let old_fedeltaranta:any;
let fedeltachange = "";
let arktikaranta:any;
let old_arktikaranta:any;
let arktikachange = "";
let vidarktikaranta:any;
let old_vidarktikaranta:any;
let vidarktikachange = "";
let brixoranta:any;
let old_brixoranta:any;
let brixochange = "";
let ekoranta:any;
let old_ekoranta:any;
let ekochange = "";
let landsranta:any;
let old_landsranta:any;
let landschange = "";
let myntroranta:any;
let old_myntroranta:any;
let myntrochange = "";
let prasparranta:any;
let old_prasparranta:any;
let prasparchange = "";
let sevendayranta:any;
let old_sevendayranta:any;
let sevendaychange = "";
let sparspiraranta:any;
let old_sparspiraranta:any;
let sparspirachange = "";
let alandranta:any;
let old_alandranta:any;
let alandchange = "";
let zaverranta:any;
let old_zaverranta:any;
let zaverchange = "";
let volvoranta: any;
let old_volvoranta: any;
let volvochange = "";

/* Emojis */
let guldMedalj = '<a href="" style="text-decoration: none;"><span role="img" aria-label="Guldmedalj" title="Första plats.">&#129351;</span></a>'
let silverdMedalj = '<a href="" style="text-decoration: none;"><span role="img" aria-label="Silvermedalj" title="Andra plats.">&#129352;</span></a>'
let bronsMedalj = '<a href="" style="text-decoration: none;"><span role="img" aria-label="Bronsmedalj" title="Tredje plats.">&#129353;</span></a>'
let varjeManad = '<a href="" style="text-decoration: none;"><span role="img" aria-label="Varje månad" title="Räntan betalas ut varje månad.">&#128198;</span></a>'
let trettioEn = '<a href="" style="text-decoration: none;"><span role="img" aria-label="31 dagar" title="Utbetalning 31 dagar från begäran.">&#128182;</span></a>'
let sparKonto = '<a href="" style="text-decoration: none;"><span role="img" aria-label="Sparkonto" title="Vanligt sparkonto.">&#128176;</span></a>'
let hardKodad = '<a href="" style="text-decoration: none;"><span role="img" aria-label="Hårdkodad ränta" title="OBS! Hårdkodad ränta. Dubbelkolla räntan.">&#128204;</span></a>'
let autoForlang = '<a href="" style="text-decoration: none;"><span role="img" aria-label="Automatisk förlängning" title="Automatisk förlängning möjlig.">&#127905;</span></a>'
let vidForlang = '<a href="" style="text-decoration: none;"><span role="img" aria-label="Förlängning" title="Vid förlängning.">&#128202;</span></a>'
let bonus = '<a href="" style="text-decoration: none;"><span role="img" aria-label="Bonus" title="Bonus vid förlängning.">&#129518;</span></a>'
let rantaUppOld = '<a href="" style="text-decoration: none;"><span role="img" aria-label="Ränte höjning" title="Räntan har höjts seda förra kontrollen. Tidigare värde inom ().">&#9195;</span></a>'
let rantaNerOld = '<a href="" style="text-decoration: none;"><span role="img" aria-label="Ränte sänkning" title="Räntan har sänkts seda förra kontrollen. Tidigare värde inom ().">&#9196;</span></a>'
let rantaUpp = '<a href="" style="text-decoration: none;"><span role="img" aria-label="Ränte höjning" title="Räntan har höjts seda förra kontrollen. Tidigare värde inom ()." style="color:green; font-size: 24px;" >&#9650;</span></a>'
let rantaNer = '<a href="" style="text-decoration: none;"><span role="img" aria-label="Ränte sänkning" title="Räntan har sänkts seda förra kontrollen. Tidigare värde inom ()." style="color: red; font-size: 24px;">&#9660;</span></a>'
let badInterest = '<a href="" style="text-decoration: none;"><span role="img" aria-label="Dålig ränta" title="Hmm...">&#129300;</span></a>'
let illaInterest = '<a href="" style="text-decoration: none;"><span role="img" aria-label="Riktigt illa" title="Nja...">&#128542;</span></a>'

const filePath = 'historik.txt';
const content = fs.readFileSync(filePath, 'utf-8');
const lines = content.split(/\r?\n/);

for (const line of lines.slice(0, -1)) {
  const [name, rate] = line.split(': ');
  const trimmedName = name.trim();
  //const trimmedRate = rate.trim();
    if (trimmedName === 'Lea Bank') {
      old_learanta = rate.trim();
      console.log(`Lea Bank Rate: ${old_learanta}`);
    }
    if (trimmedName === 'Moank') {
      old_moankranta = rate.trim();
      console.log(`Moank Rate: ${old_moankranta}`);
    }    
    if (trimmedName === 'Bluestep Bank') {
      old_blueranta = rate.trim();
      console.log(`Bluestep Bank Rate: ${old_blueranta}`);
    }
    if (trimmedName === 'EP Bank') {
      old_epranta = rate.trim();
      console.log(`EP Bank Rate: ${old_epranta}`);
    }
    if (trimmedName === 'Resurs Bank') {
      old_resursranta = rate.trim();
      console.log(`Resurs Bank Rate: ${old_resursranta}`);
    }
    if (trimmedName === 'Nordiska') {
      old_nordiskaranta = rate.trim();
      console.log(`Nordiska Rate: ${old_nordiskaranta}`);
    }
    if (trimmedName === 'Nordiska 2') {
      old_nordiska2ranta = rate.trim();
      console.log(`Nordiska 2 Rate: ${old_nordiska2ranta}`);
    }    
    if (trimmedName === 'MedMera Bank') {
      old_medranta = rate.trim();
      console.log(`MedMera Bank Rate: ${old_medranta}`);
    }
    if (trimmedName === 'SBAB') {
      old_sbabranta = rate.trim();
      console.log(`SBAB Rate: ${old_sbabranta}`);
    }
    if (trimmedName === 'Skandia Bank') {
      old_Skandiaranta = rate.trim();
      console.log(`Skandia Bank Rate: ${old_Skandiaranta}`);
    }
    if (trimmedName === 'Handelsbanken') {
      old_shbranta = rate.trim();
      console.log(`Handelsbanken Rate: ${old_shbranta}`);
    }
    if (trimmedName === 'Nordea') {
      old_nordearanta = rate.trim();
      console.log(`Nordea Rate: ${old_nordearanta}`);
    }
    if (trimmedName === 'SEB') {
      old_sebranta = rate.trim();
      console.log(`SEB Rate: ${old_sebranta}`);
    }
    if (trimmedName === 'Swedbank') {
      old_swedbankranta = rate.trim();
      console.log(`Swedbank Rate: ${old_swedbankranta}`);
    }
    if (trimmedName === 'Länsförsäkringar Bank') {
      old_lansfranta = rate.trim();
      console.log(`Länsförsäkringar Bank Rate: ${old_lansfranta}`);
    }
    if (trimmedName === 'Collector') {
      old_collectorranta = rate.trim();
      console.log(`Collector Rate: ${old_collectorranta}`);
    }
    if (trimmedName === 'Marginalen Bank') {
      old_marginalranta = rate.trim();
      console.log(`Marginalen Bank Rate: ${old_marginalranta}`);
    }
    if (trimmedName === 'Qliro') {
      old_qlirokranta = rate.trim();
      console.log(`Qliro Rate: ${old_qlirokranta}`);
    }
    if (trimmedName === 'Coeli') {
      old_coelikranta = rate.trim();
      console.log(`Coeli Rate: ${old_coelikranta}`);
    }
    if (trimmedName === 'Svea Bank') {
      old_svearanta = rate.trim();
      console.log(`Svea Bank Rate: ${old_svearanta}`);
    }
    if (trimmedName === 'Qred Bank') {
      old_qredranta = rate.trim();
      console.log(`Qred Bank Rate: ${old_qredranta}`);
    }
    if (trimmedName === 'Nstart') {
      old_nstartranta = rate.trim();
      console.log(`Nstart (Plus1) Rate: ${old_nstartranta}`);
    }
    if (trimmedName === 'Sparbanken Syd') {
      old_sparsydranta = rate.trim();
      console.log(`Sparbanken Syd Rate: ${old_sparsydranta}`);
    }
    if (trimmedName === 'Borgo') {
      old_borgoranta = rate.trim();
      console.log(`Borgo Rate: ${old_borgoranta}`);
    }
    if (trimmedName === 'JAK') {
      old_jakranta = rate.trim();
      console.log(`JAK Rate: ${old_jakranta}`);
    }
    if (trimmedName === 'Aros Kapital') {
      old_arosranta = rate.trim();
      console.log(`Aros Kapital Rate: ${old_arosranta}`);
    }
    if (trimmedName === 'Serafim Finans') {
      old_serafimranta = rate.trim();
      console.log(`Serafim Finans Rate: ${old_serafimranta}`);
    }
    if (trimmedName === 'Froda') {
      old_frodaranta = rate.trim();
      console.log(`Froda Rate: ${old_frodaranta}`);
    }
    if (trimmedName === 'Northmill Bank') {
      old_northranta = rate.trim();
      console.log(`Northmill Bank Rate: ${old_northranta}`);
    }
    if (trimmedName === 'Klarna') {
      old_klarnaranta = rate.trim();
      console.log(`Klarna Rate: ${old_klarnaranta}`);
    }
    if (trimmedName === 'HoistSpar') {
      old_hoistranta = rate.trim();
      console.log(`HoistSpar Rate: ${old_hoistranta}`);
    }
    if (trimmedName === 'Danske Bank') {
      old_danskranta = rate.trim();
      console.log(`Danske Bank Rate: ${old_danskranta}`);
    }
    if (trimmedName === 'Fedelta') {
      old_fedeltaranta = rate.trim();
      console.log(`Fedelta Rate: ${old_fedeltaranta}`);
    }
    if (trimmedName === 'Arktika Spar') {
      old_arktikaranta = rate.trim();
      console.log(`Arktika Spar Rate: ${old_arktikaranta}`);
    }

    if (trimmedName === 'Vid Forlangning Arktika Spar') {
      old_vidarktikaranta = rate.trim();
      console.log(`Vid Forlangning Arktika Spar Rate: ${old_vidarktikaranta}`);
    }

    if (trimmedName === 'Brixo') {
      old_brixoranta = rate.trim();
      console.log(`Brixo Rate: ${old_brixoranta}`);
    }
    if (trimmedName === 'Ekobanken') {
      old_ekoranta = rate.trim();
      console.log(`Ekobanken Rate: ${old_ekoranta}`);
    }
    if (trimmedName === 'Landshypotek') {
      old_landsranta = rate.trim();
      console.log(`Landshypotek Rate: ${old_landsranta}`);
    }
    if (trimmedName === 'Myntro') {
      old_myntroranta = rate.trim();
      console.log(`Myntro Rate: ${old_myntroranta}`);
    }
    if (trimmedName === 'PRA Spar') {
      old_prasparranta = rate.trim();
      console.log(`PRA Spar Rate: ${old_prasparranta}`);
    }
    if (trimmedName === 'SevenDay Bank') {
      old_sevendayranta = rate.trim();
      console.log(`SevenDay Bank Rate: ${old_sevendayranta}`);
    }
    if (trimmedName === 'Sparbanken Spira') {
      old_sparspiraranta = rate.trim();
      console.log(`Sparbanken Spira Rate: ${old_sparspiraranta}`);
    }
    if (trimmedName === 'Ålandsbanken') {
      old_alandranta = rate.trim();
      console.log(`Ålandsbanken Rate: ${old_alandranta}`);
    }
    if (trimmedName === 'Zaver') {
      old_zaverranta = rate.trim();
      console.log(`Zaver Rate: ${old_zaverranta}`);
    }
    if (trimmedName === 'Volvofinans') {
      old_volvoranta = rate.trim();
      console.log(`Volvofinans Rate: ${old_volvoranta}`);
    }    


  //console.log(`Bank: ${trimmedName}, Rate: ${rate}`);
  //console.log(line.trim());
}


// Skapar upp dagens datum.
let date = new Date()
let year = date.getFullYear();
let month = String(date.getMonth()+1).padStart(2, "0");
let day = String(date.getDate()).padStart(2, "0");
let hour = String(date.getHours()).padStart(2, "0");
let min = String(date.getMinutes()).padStart(2, "0");
let sec = String(date.getSeconds()).padStart(2, "0");
let fullDate = `${year}-${month}-${day} ${hour}:${min}:${sec}`;

test('Lea Bank', async ({ page }) => {
  let learesponse = await page.goto('https://leabank.se/spara/sparkonto-plus');
  await page.getByRole('button', { name: 'Godkänn endast nödvändiga' }).click();
  await expect(page.locator('h1')).toMatchAriaSnapshot(`- heading "Sparkonto Plus" [level=1]`);
  let newWay = await page.locator('#main-content').innerHTML();
  if (learesponse) {
    let status = learesponse.status();
    //console.log('Content:', newWay);
    if (newWay.includes('Sparkonto Plus')) {
      let leaord = newWay.indexOf('närvarande är')
      let leakakollen = newWay.substring(leaord, leaord+20)
      learanta = newWay.substring(leaord+14, leaord+18)
      learanta = learanta.replace(',', '.');
      //console.log('Content:', leabody);
      //console.log('Index..:', leaord);
      //console.log('Content:', leakakollen);
      //learanta = 1.45;
      console.log('Lea Bank');
      console.log('Fast 1 månaders ränta:', learanta, '%');
      if (learanta > old_learanta) {
        console.log('Räntan har höjts!');
        leachange = `${rantaUpp} (${old_learanta})`;
      }
      if (learanta < old_learanta) {
        console.log('Räntan har sänkts!');
        leachange = `${rantaNer} (${old_learanta})`;
      }
    }
  }
});

test('Moank', async ({ page }) => {
  let moankresponse = await page.goto('https://www.moank.se/spara-pengar');
  //await page.getByRole('button', { name: 'Tillåt alla' }).click();
  //await expect(page.locator('body')).toContainText('Spara');
  if (moankresponse) {
    let status = moankresponse.status();
    let moankbody = await moankresponse.text();
    //console.log('Content:', moankbody);
    if (moankbody.includes('Spara med fast ränta')) {
      let moankord = moankbody.indexOf('>Fast 90 dagar')
      let lmoankkollen = moankbody.substring(moankord, moankord+20)
      moankranta = moankbody.substring(moankord+157, moankord+161)
      moankranta = moankranta.replace(',', '.');
      //console.log('Content:', moankbody);
      //console.log('Index..:', moankord);
      //console.log('Content:', lmoankkollen);
      console.log('Moank');
      console.log('Fast 3 månaders ränta:', moankranta, '%');
      if (moankranta > old_moankranta) {
        console.log('Räntan har höjts!');
        moankchange = `${rantaUpp} (${old_moankranta})`;
      }
      if (moankranta < old_moankranta) {
        console.log('Räntan har sänkts!');
        moankchange = `${rantaNer} (${old_moankranta})`;
      }
    }
  }
});

test('Bluestep Bank', async ({ page }) => {
  let blueresponse = await page.goto('https://www.bluestep.se/spara/fast-ranta/');
  //await page.getByRole('button', { name: 'Godkänn alla cookies' }).click();
  //await page.getByRole('cell', { name: 'Sparkonto' }).getByRole('strong').click();
  if (blueresponse) {
    let status = blueresponse.status();
    let bluebody = await blueresponse.text();
    if (bluebody.includes('Fast 3 m&aring;nader')) {
      let blueord = bluebody.indexOf('Fast 3 m&aring;nader')
      let bluekollen = bluebody.substring(blueord, blueord+20)
      blueranta = bluebody.substring(blueord+66, blueord+70)
      blueranta = blueranta.replace(',', '.');
      //console.log('Content:', bluebody);
      //console.log('Index..:', blueord);
      //console.log('Content:', bluekollen);
      console.log('Bluestep Bank');
      console.log('Fast 3 månaders ränta:', blueranta, '%');
      if (blueranta > old_blueranta) {
        console.log('Räntan har höjts!');
        bluechange = `${rantaUpp} (${old_blueranta})`;
      }
      if (blueranta < old_blueranta) {
        console.log('Räntan har sänkts!');
        bluechange = `${rantaNer} (${old_blueranta})`;
      }
    }
  }
});

test('EP Bank (Erik Penser)', async ({ page }) => {
  //let epresponse = await page.goto('https://www.epbank.se/spar/oversikt/');
  let epresponse = await page.goto('https://www.epbank.se/oversikt-spar-copy-2/');
  //await expect(page.locator('#main')).toContainText('Spar');
  //await page.getByText('3 månaders löptid').click();
  if (epresponse) {
    let status = epresponse.status();
    let epbody = await epresponse.text();
    //console.log('Content:', epbody);
    if (epbody.includes('sparkonton')) {
      let epord = epbody.indexOf('3 månaders löptid')
      let epkollen = epbody.substring(epord, epord+20)
      epranta = epbody.substring(epord-198, epord-194)
      epranta = epranta.replace(',', '.');
      //console.log('Content:', epbody);
      //console.log('Index..:', epord);
      //console.log('Content:', epkollen);
      console.log('EP Bank (Erik Penser)');
      console.log('Fast 3 månaders ränta:', epranta, '%');
        if (epranta > old_epranta) {
        console.log('Räntan har höjts!');
        epchange = `${rantaUpp} (${old_epranta})`;
      }
      if (epranta < old_epranta) {
        console.log('Räntan har sänkts!');
        epchange = `${rantaNer} (${old_epranta})`;
      }
    }
  }
});

test('Resurs', async ({ page }) => {
  let resursresponse = await page.goto('https://www.resursbank.se/sparkonto/sparkonto-flex');
  //await page.getByRole('button', { name: 'Acceptera cookies' }).click();
  //await page.locator('span').filter({ hasText: '%' }).click();
  //await expect(page.locator('#main-content')).toContainText('Våra sparkonton');
  if (resursresponse) {
    let status = resursresponse.status();
    let resursbody = await resursresponse.text();
    //console.log('Content:', resursbody);
    if (resursbody.includes('sparkonto')) {
      let resursord = resursbody.indexOf('Sparkonto Flex ger dig')
      let resurskollen = resursbody.substring(resursord, resursord+20)
      resursranta = resursbody.substring(resursord+23, resursord+27)
      resursranta = resursranta.replace(',', '.');
      //console.log('Content:', resursbody);
      //console.log('Index..:', resursord);
      //console.log('Content:', resurskollen);
      console.log('Resurs Bank');
      console.log('Sparkonto Flex ränta:', resursranta, '%');
      if (resursranta > old_resursranta) {
        console.log('Räntan har höjts!');
        resurschange = `${rantaUpp} (${old_resursranta})`;
      }
      if (resursranta < old_resursranta) {
        console.log('Räntan har sänkts!');
        resurschange = `${rantaNer} (${old_resursranta})`;
      }
    }
  }
});

test('Nordiska Kreditmarknadsbolaget', async ({ page }) => {
  let nordiskaresponse = await page.goto('https://www.nordiska.se/spara/');
  //await page.getByRole('button', { name: 'Acceptera' }).click();
  //await expect(page.locator('[id="_30-11"]')).toContainText('Nordiska FIX');
  //await expect(page.locator('[id="_30-40"]')).toContainText('Spara');
  //await expect(page.locator('[id="_desktop-header"]')).toContainText('Logotype');
  if (nordiskaresponse) {
    let status = nordiskaresponse.status();
    let nordiskabody = await nordiskaresponse.text();
    //console.log('Content:', nordiskabody);
    if (nordiskabody.includes('Sparkonto')) {
      let nordriskaord = nordiskabody.indexOf('nordiskaFix3Mnad')
      let nordiskakollen = nordiskabody.substring(nordriskaord, nordriskaord+20)
      nordiskaranta = nordiskabody.substring(nordriskaord+21, nordriskaord+25)
      nordiskaranta = nordiskaranta.replace(',', '.');
      //console.log('Content:', nordiskabody);
      //console.log('Index..:', nordriskaord);
      //console.log('Content:', nordiskakollen);
      console.log('Nordiska Kreditmarknadsbolaget');
      console.log('Fast 3 månaders ränta:', nordiskaranta, '%');
      if (nordiskaranta > old_nordiskaranta) {
        console.log('Räntan har höjts!');
        nordiskachange = `${rantaUpp} (${old_nordiskaranta})`;
      }
      if (nordiskaranta < old_nordiskaranta) {
        console.log('Räntan har sänkts!');
        nordiskachange = `${rantaNer} (${old_nordiskaranta})`;
      }
    }
  }
});

/* 2026-09-06 Inte så rolig ränta längre. Plockar bort denna. */
/* 2026-10-14 Nordiska 2 Kreditmarknadsbolaget har höjt räntan till 3,00%. Lägger tillbaka denna igen. */
test('Nordiska 2 Kreditmarknadsbolaget', async ({ page }) => {
  let nordiska2response = await page.goto('https://www.nordiska.se/spara/');
  //await page.getByRole('button', { name: 'Acceptera' }).click();
  //await expect(page.locator('[id="_30-11"]')).toContainText('Nordiska FIX');
  //await expect(page.locator('[id="_30-40"]')).toContainText('Spara');
  //await expect(page.locator('[id="_desktop-header"]')).toContainText('Logotype');
  if (nordiska2response) {
    let status = nordiska2response.status();
    let nordiska2body = await nordiska2response.text();
    //console.log('Content:', nordiska2body);
    if (nordiska2body.includes('Sparkonto')) {
      let nordriska2ord = nordiska2body.indexOf('nordiskaFix2Mnad')
      let nordiska2kollen = nordiska2body.substring(nordriska2ord, nordriska2ord+20)
      nordiska2ranta = nordiska2body.substring(nordriska2ord+21, nordriska2ord+25)
      nordiska2ranta = nordiska2ranta.replace(',', '.');
      //console.log('Content:', nordiska2body);
      //console.log('Index..:', nordriska2ord);
      //console.log('Content:', nordiska2kollen);
      console.log('Nordiska 2 Kreditmarknadsbolaget');
      console.log('Fast 2 månaders ränta:', nordiska2ranta, '%');
      if (nordiska2ranta > old_nordiska2ranta) {
        console.log('Räntan har höjts!');
        nordiska2change = `${rantaUpp} (${old_nordiska2ranta})`;
      }
      if (nordiska2ranta < old_nordiska2ranta) {
        console.log('Räntan har sänkts!');
        nordiska2change = `${rantaNer} (${old_nordiska2ranta})`;
      }      
    }
  }
});

test('MedMera Bank', async ({ page }) => {
  let medresponse = await page.goto('https://medmerabank.se/spara/fastrantekonto');
  //await page.getByRole('button', { name: 'Tillåt alla' }).click();
  //await expect(page.locator('h1')).toContainText('Fasträntekonto');
  if (medresponse) {
    let status = medresponse.status();
    let medbody = await medresponse.text();
    //console.log(medbody)
    if (medbody.includes('Fasträntekonto')) {
      let medord = medbody.indexOf('>3 mån (med')
      let medkollen = medbody.substring(medord, medord+20)
      medranta = medbody.substring(medord+12, medord+16)
      medranta = medranta.replace(',', '.');
      //console.log('Content:', medbody);
      //console.log('Index..:', medord);
      //console.log('Content:', medkollen);
      console.log('MedMera Bank');
      console.log('Fast 3 månaders ränta:', medranta, '%');
      if (medranta > old_medranta) {
        console.log('Räntan har höjts!');
        medchange = `${rantaUpp} (${old_medranta})`;
      }
      if (medranta < old_medranta) {
        console.log('Räntan har sänkts!');
        medchange = `${rantaNer} (${old_medranta})`;
      }
    }
  }
});

test('SBAB', async ({ page }) => {
  await page.goto('https://www.sbab.se/1/privat/spara/sparkonto/fastrantekonto.html?content=second');

  await expect(page.locator('tbody')).toMatchAriaSnapshot(`- cell /\\d+,\\d+ %/`);
  let newWay = await page.locator('tbody').textContent();
  let next = 'no';
  //console.log('Content:', newWay);
  if (newWay = '3 mån') {
    console.log('Hello:', newWay);
    next = 'yes';
  };
  if (newWay = '2,40 %') {
    console.log('Hello:', newWay);
  };
  if (next = 'yes') {
    console.log('next:', newWay);
    next = 'no';
    sbabranta = newWay.substring(0, 4);
  };

  sbabranta = sbabranta.replace(',', '.');
  console.log('SBAB');
  console.log('Fast 3 månaders ränta:', sbabranta, '%');
        if (sbabranta > old_sbabranta) {
        console.log('Räntan har höjts!');
        sbabchange = `${rantaUpp} (${old_sbabranta})`;
      }
      if (sbabranta < old_sbabranta) {
        console.log('Räntan har sänkts!');
        sbabchange = `${rantaNer} (${old_sbabranta})`;
      }
});

test('Skandia Bank', async ({ page }) => {
  let skandiaresponse = await page.goto('https://www.skandia.se/vardagstjanster/konton-kort/fastrantekonto/');
  //await page.getByRole('button', { name: 'Jag godkänner alla' }).click();
  //await expect(page.locator('tbody')).toContainText('2,75 %');
  if (skandiaresponse) {
    let status = skandiaresponse.status();
    let skandiabody = await skandiaresponse.text();
    console.log(skandiabody)
    //if (skandiabody.includes('Fasträntekonto')) {
      let skandiabord = skandiabody.indexOf('r&#xE4;nta&quot;,&quot;cells&quot;:[&quot;')
      let skandiakollen = skandiabody.substring(skandiabord, skandiabord+20)
      Skandiaranta = skandiabody.substring(skandiabord+42, skandiabord+46)
      Skandiaranta = Skandiaranta.replace(',', '.');
      //console.log('Content:', skandiabody);
      //console.log('Index..:', skandiabord);
      //console.log('Content:', skandiakollen);
      console.log('Skandia Bank');
      console.log('Fast 3 månaders ränta:', Skandiaranta, '%');
      if (Skandiaranta > old_Skandiaranta) {
        console.log('Räntan har höjts!');
        Skandiachange = `${rantaUpp} (${old_Skandiaranta})`;
      }
      if (Skandiaranta < old_Skandiaranta) {
        console.log('Räntan har sänkts!');
        Skandiachange = `${rantaNer} (${old_Skandiaranta})`;
      }
    //}
  }
});

test('Swedbank', async ({ page }) => {
  let swedbankresponse = await page.goto('https://www.swedbank.se/privat/spara-och-placera/sparkonton/fastrantekonto.html');
  //await page.getByText('Godkänn alla cookies').click();
  //await expect(page.locator('#page-content')).toContainText('Fasträntekonto');
  if (swedbankresponse) {
    let status = swedbankresponse.status();
    let swedbankbody = await swedbankresponse.text();
    //console.log('Content:', swedbankbody);
    if (swedbankbody.includes('fasträntekonto')) {
      let swedbaknord = swedbankbody.indexOf('>3 mån<')
      let swedbankkollen = swedbankbody.substring(swedbaknord, swedbaknord+20)
      swedbankranta = swedbankbody.substring(swedbaknord+15, swedbaknord+19)
      swedbankranta = swedbankranta.replace(',', '.');
      //console.log('Content:', swedbankbody);
      //console.log('Index..:', swedbaknord);
      //console.log('Content:', swedbankkollen);
      console.log('Swedbank');
      console.log('Fast 3 månaders ränta:', swedbankranta, '%');
      if (swedbankranta > old_swedbankranta) {
        console.log('Räntan har höjts!');
        swedbankchange = `${rantaUpp} (${old_swedbankranta})`;
      }
      if (swedbankranta < old_swedbankranta) {
        console.log('Räntan har sänkts!');
        swedbankchange = `${rantaNer} (${old_swedbankranta})`;
      }
    }
  }
});

/* 2025-06-14 Plockar bort SHB en stund. Allt har blivit en SVG bild?!?!? Sätter räntan fast så länge. */
/* 2025-06-26 SHB fakead men ändå med ett klick på rätt ränta. För att ha lite koll. */
/* 2025-08-28 Nu är vi tillbaka till hederliga kollen. */
/* 2026-01-17 Plockar bort SHB en stund. Allt har blivit en SVG bild?!?!? IGEN!!! Sätter räntan fast så länge. */
/* 2026-09-29 Löst problemet. M h a (newWay .innerHTML()) */

test('Handelsbanken', async ({ page }) => {
  let shbresponse = await page.goto('https://www.handelsbanken.se/sv/privat/spara/sparkonton-och-rantor');
   await expect(page.locator('shb-sepu-account-interests')).toMatchAriaSnapshot(`- cell "3 månader med automatisk förlängning"`);
   //await expect(page.locator('shb-sepu-account-interests')).toMatchAriaSnapshot(`- cell /\\d+,\\d+ %/`);
   let newWay = await page.locator('shb-sepu-account-interests').innerHTML();

   if (shbresponse) {
     let status = shbresponse.status();
     //console.log(newWay)
     let shbord = newWay.indexOf('3 månader med automatisk förlängning')
     let shbkollen = newWay.substring(shbord, shbord+200)
     shbranta = newWay.substring(shbord+290, shbord+294)
     shbranta = shbranta.replace(',', '.');
     //console.log('Content:', newWay);
     //console.log('Index..:', shbord);
     //console.log('Content:', shbkollen);
     console.log('Handelsbanken');
     console.log('Fast 3 månaders ränta:', shbranta, '%');
   }

      if (shbranta > old_shbranta) {
        console.log('Räntan har höjts!');
        shbchange = `${rantaUpp} (${old_shbranta})`;
      }
      if (shbranta < old_shbranta) {
        console.log('Räntan har sänkts!');
        shbchange = `${rantaNer} (${old_shbranta})`;
      }
});

test('Nordea', async ({ page }) => {
  let nordearesponse = await page.goto('https://www.nordea.se/privat/produkter/spara-investera/sparkonton/fastrantekonto.html');
  //await page.getByRole('button', { name: 'Godkänn alla' }).click();
  //await expect(page.locator('#content-start')).toContainText('Fasträntekonto');
  if (nordearesponse) {
    let status = nordearesponse.status();
    let nordeabody = await nordearesponse.text();
    //console.log('Content:', nordeabody);
    if (nordeabody.includes('fasträntekonto')) {
      let nordeaord = nordeabody.indexOf('left">3 månader')
      let nordeakollen = nordeabody.substring(nordeaord, nordeaord+20)
      nordearanta = nordeabody.substring(nordeaord+58, nordeaord+62)
      nordearanta = nordearanta.replace(',', '.');
      //console.log('Content:', nordeabody);
      //console.log('Index..:', nordeaord);
      //console.log('Content:', nordeakollen);
      console.log('Nordea');
      console.log('Fast 3 månaders ränta:', nordearanta, '%');
      if (nordearanta > old_nordearanta) {
        console.log('Räntan har höjts!');
        nordeachange = `${rantaUpp} (${old_nordearanta})`;
      }
      if (nordearanta < old_nordearanta) {
        console.log('Räntan har sänkts!');
        nordeachange = `${rantaNer} (${old_nordearanta})`;
      }
    }
  } 
});

test('SEB', async ({ page }) => {
  let sebrespones = await page.goto('https://seb.se/privat/spara-och-investera/sparkonto-och-depa/placeringskonto?icmp=sebsep_enklaspar_rb_x_placeringskonto#sparkonto');
  //await page.getByRole('button', { name: 'Acceptera alla kakor' }).click();
  //await expect(page.locator('#placeringskonto---ett-sparkonto-med-fast-ranta')).toContainText('Placeringskonto');
  if (sebrespones) {
    let status = sebrespones.status();
    let sebbody = await sebrespones.text();
    //console.log('Content:', sebbody);
    if (sebbody.includes('fasträntekonto')) {
      let sebord = sebbody.indexOf('>3 månader<')
      let sebkollen = sebbody.substring(sebord, sebord+20)
      sebranta = sebbody.substring(sebord+90, sebord+94)
      sebranta = sebranta.replace(',', '.');
      //console.log('Content:', sebbody);
      //console.log('Index..:', sebord);
      //console.log('Content:', sebkollen);
      console.log('SEB');
      console.log('Fast 3 månaders ränta:', sebranta, '%');
      if (sebranta > old_sebranta) {
        console.log('Räntan har höjts!');
        sebchange = `${rantaUpp} (${old_sebranta})`;
      }
      if (sebranta < old_sebranta) {
        console.log('Räntan har sänkts!');
        sebchange = `${rantaNer} (${old_sebranta})`;
      }
    }
  }  
});

/* 2025-06-15 Går inte att komma åt ifrån GitHub??? Plockar bort Länsförsäkringar så länge... Sätter fastränta. */

test('Lansforsakringar', async ({ page }) => {
  let lansfresponse = await page.goto('https://www.lansforsakringar.se/stockholm/privat/bank/spara/alla-konton-for-sparande/fastrantekonto/');
  //await page.getByRole('button', { name: 'Tillåt alla' }).click();
  //await page.getByRole('button', { name: 'Tillåt alla' }).click();
  //await expect(page.locator('h1')).toContainText('Fasträntekonto');
  if (lansfresponse) {
    let status = lansfresponse.status();
    let lansfbody = await lansfresponse.text();
    //console.log('Content:', lansfbody);
    if (lansfbody.includes('konto')) {
      let lansford = lansfbody.indexOf('>3 m&aring;nader<')
      let lansfkollen = lansfbody.substring(lansford, lansford+20)
      lansfranta = lansfbody.substring(lansford+66, lansford+70)
      lansfranta = lansfranta.replace(',', '.');
      //console.log('Content:', lansfbody);
      //console.log('Index..:', lansford);
      //console.log('Content:', lansfkollen);
      console.log('Länsförsäkringar Bank');
      console.log('Fast 3 månaders ränta:', lansfranta, '%');
      if (lansfranta > old_lansfranta) {
        console.log('Räntan har höjts!');
        lansfchange = `${rantaUpp} (${old_lansfranta})`;
      }
      if (lansfranta < old_lansfranta) {
        console.log('Räntan har sänkts!');
        lansfchange = `${rantaNer} (${old_lansfranta})`;
      }
    }
  }
});

/* 2026-02-10 Hårdkodar räntan 2,60 ovan (let collectorranta = "2.60";) CI/CD/GitHub verkar inte köra Collector av någon anledning? Funkar bra lokal? */
/* 2026-09-06 Collector verkar fungera igen. Plockar bort hårdkodningen. */

test('Collector', async ({ page }) => {
  let collectorresponse = await page.goto('https://www.collector.se/spara-pengar/aktuella-sparrantor/');
  //await page.getByRole('button', { name: 'Acceptera alla' }).click();
  //await expect(page.locator('h1')).toContainText('Aktuella sparräntor');
  //await page.locator('label').filter({ hasText: '3-6 mån' }).click();
  if (collectorresponse) {
    let status = collectorresponse.status();
    let collectorbody = await collectorresponse.text();
    //console.log('Content:', collectorbody);
    if (collectorbody.includes('spar')) {
      let collectorord = collectorbody.indexOf('3-m&aring;naders sparkonto')
      let collectorkollen = collectorbody.substring(collectorord, collectorord+20)
      collectorranta = collectorbody.substring(collectorord+118, collectorord+122)
      collectorranta = collectorranta.replace(',', '.');
      //console.log('Content:', collectorbody);
      //console.log('Index..:', collectorord);
      //console.log('Content:', collectorkollen);
      console.log('Collector');
      console.log('Fast 3 månaders ränta:', collectorranta, '%');
      if (collectorranta > old_collectorranta) {
        console.log('Räntan har höjts!');
        collectorchange = `${rantaUpp} (${old_collectorranta})`;
      }
      if (collectorranta < old_collectorranta) {
        console.log('Räntan har sänkts!');
        collectorchange = `${rantaNer} (${old_collectorranta})`;
      }
    }
  }  
});

test('Marginalen Bank', async ({ page }) => {
  let marginalresponse = await page.goto('https://www.marginalen.se/privat/banktjanster/spara/fastrantekonto/');
  //await page.getByRole('button', { name: 'Tillåt alla' }).click();
  //await expect(page.locator('#fatsrantekontot-innehall-ingress2-16820')).toContainText('Det här är Fasträntekontot');
  let marginalspecial = await (page.locator('#fastrantekontot-tabell-3552')).textContent();
  if (marginalresponse) {
    let status = marginalresponse.status();
    let marginalbody = await marginalresponse.text();
    //let marginalspecial = await (page.locator('#fastrantekontot-tabell-3552')).textContent();
    //console.log('Content:', marginalbody);
    if (marginalbody.includes('Fastr&#xE4;ntekontot')) {
      let marginalord = marginalspecial.indexOf('VillkorFasträntekontoBindningstid')
      let marginalkollen = marginalspecial.substring(marginalord, marginalord+20)
      marginalranta = marginalspecial.substring(marginalord+39, marginalord+43)
      marginalranta = marginalranta.replace(',', '.');
      //console.log('Content:', marginalbody);
      //console.log('Index..:', marginalord);
      //console.log('Content:', marginalkollen);
      //let marginalranta = await (page.locator('#fastrantekontot-tabell-3552')).textContent();
      console.log('Marginalen Bank');
      console.log('Fast 3 månaders ränta:', marginalranta, '%');
      if (marginalranta > old_marginalranta) {
        console.log('Räntan har höjts!');
        marginalchange = `${rantaUpp} (${old_marginalranta})`;
      }
      if (marginalranta < old_marginalranta) {
        console.log('Räntan har sänkts!');
        marginalchange = `${rantaNer} (${old_marginalranta})`;
      }
    }
  }
});

test('Qliro', async ({ page }) => {
  let qliroresponse = await page.goto('https://www.qliro.com/sv-se/spara');
  //await page.getByRole('button', { name: 'Acceptera alla cookies' }).click();
  //await expect(page.getByRole('main')).toContainText('Fast');
  //let qlirospecial = await (page.locator('div').filter({ hasText: '%2,60RörligtsparkontoVå' }).nth(1)).textContent();
  if (qliroresponse) {
    let status = qliroresponse.status();
    let qlirobody = await qliroresponse.text();
    //console.log('Content:', qlirobody);
    if (qlirobody.includes('sparkonto')) {
      //let qlirokord = qlirobody.indexOf('med</span><span class="StyledTitle_part__9uu2C StyledTitle_highlight__Yag_6 StyledTitle_last-in-segment__M8d15 StyledTitle_green___0HF9">')
      let qlirokord = qlirobody.indexOf('>3 månader: ')
      let qlirokollen = qlirobody.substring(qlirokord, qlirokord+20)
      qlirokranta = qlirobody.substring(qlirokord+12, qlirokord+16)
      qlirokranta = qlirokranta.replace(',', '.');
      //console.log('Content:', qlirobody);
      //console.log('Index..:', qlirokord);
      //console.log('Content:', qlirokollen);
      console.log('Qliro');
      console.log('Fast 3 månaders ränta:', qlirokranta, '%');
      if (qlirokranta > old_qlirokranta) {
        console.log('Räntan har höjts!');
        qlirochange = `${rantaUpp} (${old_qlirokranta})`;
      }
      if (qlirokranta < old_qlirokranta) {
        console.log('Räntan har sänkts!');
        qlirochange = `${rantaNer} (${old_qlirokranta})`;
      }
    }
  }
});

test('Coeli', async ({ page }) => {
  let coeliresponse = await page.goto('https://coeli.se/spara/');
  //await page.getByRole('button', { name: 'Acceptera alla' }).click();
  //await expect(page.locator('#di-2-col-media')).toContainText('Öppna sparkonto');
  //await page.locator('div').filter({ hasText: 'Våra räntorSpara med hög rä' }).nth(2).click();
  //await page.getByText('Sparkonto rörlig ränta 3,50 %').click();
  //let coelispecial = await (page.locator('div').filter({ hasText: 'Våra räntorSpara med hög rä' }).nth(2)).textContent();
  if (coeliresponse) {
    let status = coeliresponse.status();
    let coelibody = await coeliresponse.text();
    //console.log('Content:', coelibody);
    if (coelibody.includes('sparkonto')) {
      let coelikord = coelibody.indexOf('Sparkonto 3 månader:')
      let coelikollen = coelibody.substring(coelikord, coelikord+20)
      coelikranta = coelibody.substring(coelikord+21, coelikord+25)
      coelikranta = coelikranta.replace(',', '.');
      //console.log('Content:', coelibody);
      //console.log('Index..:', qlirokord);
      //console.log('Content:', qlirokollen);
      console.log('Coeli');
      console.log('Fast 3 månaders ränta:', coelikranta, '%');
      if (coelikranta > old_coelikranta) {
        console.log('Räntan har höjts!');
        coelichange = `${rantaUpp} (${old_coelikranta})`;
      }
      if (coelikranta < old_coelikranta) {
        console.log('Räntan har sänkts!');
        coelichange = `${rantaNer} (${old_coelikranta})`;
      }
    }
  }
});

test('Svea Bank', async ({ page }) => {
  let svearesponse = await page.goto('https://www.svea.com/sv-se/privat/spara/fastr%C3%A4ntekonto');
  //await page.getByRole('button', { name: 'Tillåt alla cookies' }).click();
  //await expect(page.locator('#hero-heading')).toContainText('Fasträntekonto');
  //await page.locator('#main-content > div > div:nth-child(4)').click();
  //await page.locator('div:nth-child(4) > .mx-4').click();
  //await page.getByText('2,85').click();
  if (svearesponse) {
    let status = svearesponse.status();
    let sveabody = await svearesponse.text();
    //console.log('Content:', sveabody);
    if (sveabody.includes('Fasträntekonto')) {
      let sveaord = sveabody.indexOf('3 månader')
      let sveakollen = sveabody.substring(sveaord, sveaord+20)
      svearanta = sveabody.substring(sveaord+253, sveaord+257)
      svearanta = svearanta.replace(',', '.');
      //console.log('Content:', sveabody);
      //console.log('Index..:', sveakord);
      //console.log('Content:', sveakollen);
      console.log('Svea Bank');
      console.log('Fast 3 månaders ränta:', svearanta, '%');
      if (svearanta > old_svearanta) {
        console.log('Räntan har höjts!');
        sveachange = `${rantaUpp} (${old_svearanta})`;
      }
      if (svearanta < old_svearanta) {
        console.log('Räntan har sänkts!');
        sveachange = `${rantaNer} (${old_svearanta})`;
      }
    }
  }
});

test('Qred Bank', async ({ page }) => {
  let qredresponse = await page.goto('https://www.qred.se/sparkonto');
  //await page.getByRole('button', { name: 'Acceptera alla cookies' }).click();
  //await expect(page.locator('body')).toContainText('Sparkonto Fast');
  //await page.locator('#w-node-_793c7bf6-93cc-6681-7f99-ebfd74effe9c-4f2d5aef > .text-align-center').click();
  //await page.getByText('3 mån').click();
  //await page.getByText('3,40 %', { exact: true }).click();
  if (qredresponse) {
    let status = qredresponse.status();
    let qredbody = await qredresponse.text();
    //console.log('Content:', qredbody);
    if (qredbody.includes('Sparkonto Fast')) {
      let qredord = qredbody.indexOf('>3 mån</div>')
      let qredkollen = qredbody.substring(qredord, qredord+20)
      qredranta = qredbody.substring(qredord+43, qredord+47)
      qredranta = qredranta.replace(',', '.');
      //console.log('Content:', qredbody);
      //console.log('Index..:', qredord);
      //console.log('Content:', qredkollen);
      console.log('Qred Bank');
      console.log('Fast 3 månaders ränta:', qredranta, '%');
      if (qredranta > old_qredranta) {
        console.log('Räntan har höjts!');
        qredchange = `${rantaUpp} (${old_qredranta})`;
      }
      if (qredranta < old_qredranta) {
        console.log('Räntan har sänkts!');
        qredchange = `${rantaNer} (${old_qredranta})`;
      }
    }
  }
});

test('NstartPlus1', async ({ page }) => {
  let nstartresponse = await page.goto('https://www.plus1.com/');
  //await page.getByRole('button', { name: 'Godkänn alla' }).click();
  //await expect(page.locator('#splide01-slide01')).toContainText('Sparkonto Fast 3 mån');
  if (nstartresponse) {
    let status = nstartresponse.status();
    let nstartbody = await nstartresponse.text();
    //console.log('Content:', nstartbody);
    if (nstartbody.includes('sparkonton')) {
      let nstartord = nstartbody.indexOf('Sparkonto Fast 3 mån</div>')
      let nstartkollen = nstartbody.substring(nstartord, nstartord+20)
      nstartranta = nstartbody.substring(nstartord+83, nstartord+87)
      nstartranta = nstartranta.replace(',', '.');
      //console.log('Content:', nstartbody);
      //console.log('Index..:', nstartord);
      //console.log('Content:', sveakollen);
      console.log('Plus1 (Nstart)');
      console.log('Fast 3 månaders ränta:', nstartranta, '%');
      if (nstartranta > old_nstartranta) {
        console.log('Räntan har höjts!');
        nstartchange = `${rantaUpp} (${old_nstartranta})`;
      }
      if (nstartranta < old_nstartranta) {
        console.log('Räntan har sänkts!');
        nstartchange = `${rantaNer} (${old_nstartranta})`;
      }
    }
  }
});

/* 20250319: Denna sida har havererat, den visar bara låneräntor ggr 5 :) plockar bort den så länge. */
/* 20250325: Uppdaterad till nya utseendet. */
test('Sparbanken Syd', async ({ page }) => {
  let sparsydresponse = await page.goto('https://www.sparbankensyd.se/sv/privat/vara-tjanster/spara/sparkonto');
  //await page.getByRole('button', { name: 'Godkänn alla' }).click();
  //await expect(page.locator('#main-content')).toContainText('Fasträntekonto');
  //await expect(page.getByRole('rowgroup')).toContainText('2,45');
  //await expect(page.getByRole('rowgroup')).toMatchAriaSnapshot(`- cell "3 mån"`);
  if (sparsydresponse) {
    let status = sparsydresponse.status();
    let sparsydbody = await sparsydresponse.text();
    //console.log('Content:', sparsydbody);
    if (sparsydbody.includes('Fasträntekonto')) {
      let sparsydord = sparsydbody.indexOf('>&nbsp;3 m&aring;n')
      //let sparsydord2 = sparsydspecial.indexOf('2,70')
      let sparsydkollen = sparsydbody.substring(sparsydord, sparsydord+20)
      sparsydranta = sparsydbody.substring(sparsydord+81, sparsydord+85)
      sparsydranta = sparsydranta.replace(',', '.');
      //console.log('Content:', sparsydbody);
      //console.log('Index..:', sparsydord);
      //console.log('Index2.:', sparsydord2);
      //console.log('Content:', sparsydkollen);
      console.log('Sparbanken Syd');
      console.log('Fast 3 månaders ränta:', sparsydranta, '%');
      if (sparsydranta > old_sparsydranta) {
        console.log('Räntan har höjts!');
        sparsydchange = `${rantaUpp} (${old_sparsydranta})`;
      }
      if (sparsydranta < old_sparsydranta) {
        console.log('Räntan har sänkts!');
        sparsydchange = `${rantaNer} (${old_sparsydranta})`;
      }
    }
  }
});

test('Borgo', async ({ page }) => {
  let borgoresponse = await page.goto('https://www.borgohypotek.se/sparkonto#privatpersoner');
  //await expect(page.locator('#privatpersoner')).toContainText('sparräntor');
  if (borgoresponse) {
    let status = borgoresponse.status();
    let borgobody = await borgoresponse.text();
    //console.log('Content:', borgobody);
    if (borgobody.includes('Borgos sparräntor')) {
      let borgoord = borgobody.indexOf('fixed_3_months')
      let borgokollen = borgobody.substring(borgoord, borgoord+20)
      borgoranta = borgobody.substring(borgoord+27, borgoord+31)
      borgoranta = borgoranta.replace(',', '.');
      //console.log('Content:', borgobody);
      //console.log('Index..:', borgoord);
      //console.log('Content:', borgokollen);
      console.log('Borgo');
      console.log('Fast 3 månaders ränta:', borgoranta, '%');
      if (borgoranta > old_borgoranta) {
        console.log('Räntan har höjts!');
        borgochange = `${rantaUpp} (${old_borgoranta})`;
      }
      if (borgoranta < old_borgoranta) {
        console.log('Räntan har sänkts!');
        borgochange = `${rantaNer} (${old_borgoranta})`;
      }
    }
  }
});


/* 2026-06-10 Plockar bort BROCC dom har gömt räntan i en .pdf. */

// test('Brocc', async ({ page }) => {
//   let broccresponse = await page.goto('https://brocc.se/spara');
//   //await page.getByRole('button', { name: 'Acceptera alla cookies' }).click();
//   //await expect(page.getByRole('main')).toContainText('sparkonto');
//   if (broccresponse) {
//     let status = broccresponse.status();
//     let broccbody = await broccresponse.text();
//     //console.log('Content:', broccbody);
//     if (broccbody.includes('Brocc Tillväxt')) {
//       let broccord = broccbody.indexOf('>Brocc Tillväxt')
//       let brocckollen = broccbody.substring(broccord, broccord+20)
//       broccranta = broccbody.substring(broccord+16, broccord+20)
//       //console.log('Content:', broccbody);
//       //console.log('Index..:', broccord);
//       //console.log('Content:', brocckollen);
//       console.log('Brocc');
//       console.log('Fast 3 månaders ränta:', broccranta, '%');
//     }
//   }
// });

test('JAK Medlemsbank', async ({ page }) => {
  let jakresponse = await page.goto('https://www.jak.se/spara-placera/oppna-konto/');
  //await page.getByRole('button', { name: 'Acceptera alla' }).click();
  //await expect(page.locator('h1')).toContainText('Spara');
  if (jakresponse) {
    let status = jakresponse.status();
    let jakbody = await jakresponse.text();
    //console.log('Content:', jakbody);
    if (jakbody.includes('Spara')) {
      let jakord = jakbody.indexOf('i årsränta med 3 månaders bindningstid')
      //let jakord2 = jakbody.indexOf('3 %*')
      let jakkollen = jakbody.substring(jakord, jakord+20)
      jakranta = jakbody.substring(jakord-7, jakord-3)
      jakranta = jakranta.replace(',', '.');
      //console.log('Content:', jakbody);
      //console.log('Index..:', jakord);
      //console.log('Index2.:', jakord2);
      //console.log('Content:', jakkollen);
      console.log('JAK Medlemsbank');
      console.log('Fast 3 månaders ränta:', jakranta, '%');
      if (jakranta > old_jakranta) {
        console.log('Räntan har höjts!');
        jakchange = `${rantaUpp} (${old_jakranta})`;
      }
      if (jakranta < old_jakranta) {
        console.log('Räntan har sänkts!');
        jakchange = `${rantaNer} (${old_jakranta})`;
      }
    }
  }
});

/* Aros Kapital verkar nedstängt?!?! 2025-02-11 */

test('Aros Kapital', async ({ page }) => {
  test.slow();
  let arosresponse = await page.goto('https://aroskapital.se/tjanst/spara-privat/');
  //await page.getByRole('button', { name: 'Acceptera alla cookies' }).click();
  //await expect(page.locator('#sectionContainer')).toContainText('Spara');
  if (arosresponse) {
    let status = arosresponse.status();
    let arosbody = await arosresponse.text();
    //console.log('Content:', arosbody);
    if (arosbody.includes('Spara')) {
      let arosord = arosbody.indexOf('>3 månader')
      let aroskollen = arosbody.substring(arosord, arosord+20)
      arosranta = arosbody.substring(arosord+510, arosord+514)
      arosranta = arosranta.replace(',', '.');
      //console.log('Content:', arosbody);
      //console.log('Index..:', arosord);
      //console.log('Content:', aroskollen);
      console.log('Aros Kapital');
      console.log('Fast 3 månaders ränta:', arosranta, '%');
      if (arosranta > old_arosranta) {
        console.log('Räntan har höjts!');
        aroschange = `${rantaUpp} (${old_arosranta})`;
      }
      if (arosranta < old_arosranta) {
        console.log('Räntan har sänkts!');
        aroschange = `${rantaNer} (${old_arosranta})`;
      }
    }
  }
});

test('Serafim Finans', async ({ page }) => {
  let serafimresponse = await page.goto('https://serafimfinans.se/spara');
  //await page.getByRole('button', { name: 'Tillåt alla cookies' }).click();
  //await expect(page.locator('#hs_cos_wrapper_widget_1715868504032')).toContainText('sparkonto');
  if (serafimresponse) {
    let status = serafimresponse.status();
    let serafimbody = await serafimresponse.text();
    //console.log('Content:', serafimbody);
    if (serafimbody.includes('sparkonto')) {
      let serafimord = serafimbody.indexOf('<h3 class="h5 font-weight--bold" data-accordion-trigger>SeraFast privat 3 mån')
      let serafimkollen = serafimbody.substring(serafimord, serafimord+120)
      serafimranta = serafimbody.substring(serafimord+80, serafimord+84)
      serafimranta = serafimranta.replace(',', '.');
      //console.log('Content:', serafimbody);
      //console.log('Index..:', serafimord);
      //console.log('Content:', serafimkollen);
      console.log('Serafim Finans');
      console.log('Fast 3 månaders ränta:', serafimranta, '%');
      if (serafimranta > old_serafimranta) {
        console.log('Räntan har höjts!');
        serafimchange = `${rantaUpp} (${old_serafimranta})`;
      }
      if (serafimranta < old_serafimranta) {
        console.log('Räntan har sänkts!');
        serafimchange = `${rantaNer} (${old_serafimranta})`;
      }
    }
  }
});

test('Froda', async ({ page }) => {
  let frodaresponse = await page.goto('https://www.froda.se/sparkonto');
  //await page.getByRole('button', { name: 'Acceptera alla' }).click();
  //await expect(page.locator('h1')).toContainText('Sparkonto');
  //await page.locator('div').filter({ hasText: '3.3%Ränta - 3 mån3.3%Ränta -' }).nth(1).click();
  if (frodaresponse) {
    let status = frodaresponse.status();
    let frodabody = await frodaresponse.text();
    //console.log('Content:', frodabody);
    if (frodabody.includes('Sparkonto')) {
      let frodaord = frodabody.indexOf('>Ränta -  3 mån')
      let frodakollen = frodabody.substring(frodaord, frodaord+20)
      frodaranta = frodabody.substring(frodaord-128, frodaord-124)
      frodaranta = frodaranta.replace(',', '.');
      //console.log('Content:', frodabody);
      //console.log('Index..:', frodaord);
      //console.log('Content:', frodakollen);
      console.log('Froda');
      console.log('Fast 3 månaders ränta:', frodaranta, '%');
      if (frodaranta > old_frodaranta) {
        console.log('Räntan har höjts!');
        frodachange = `${rantaUpp} (${old_frodaranta})`;
      }
      if (frodaranta < old_frodaranta) {
        console.log('Räntan har sänkts!');
        frodachange = `${rantaNer} (${old_frodaranta})`;
      }
    }
  }
});

/* 2015-03-25: Uppdaterad till nya utseenset. */
test('Northmill Bank', async ({ page }) => {
  let northresonse = await page.goto('https://www.northmill.com/se/spara/fastrantekonto/');
  //await page.getByRole('button', { name: 'Tillåt alla' }).click();
  //await expect(page.locator('h1')).toContainText('Fasträntekonto');
  //await page.getByText('%').nth(1).click();
  //await page.getByText('3 månader med fast årsränta').click();
  if (northresonse) {
    let status = northresonse.status();
    let northbody = await northresonse.text();
    //console.log('Content:', northbody);
    if (northbody.includes('Fasträntekonto')) {
      let northord = northbody.indexOf('3 månader med fast årsränta')
      let northkollen = northbody.substring(northord, northord+20)
      northranta = northbody.substring(northord+138, northord+142)
      northranta = northranta.replace(',', '.');
      //console.log('Content:', northbody);
      //console.log('Index..:', northord);
      //console.log('Content:', northkollen);
      console.log('Northmill Bank');
      console.log('Fast 3 månaders ränta:', northranta, '%');
      if (northranta > old_northranta) {
        console.log('Räntan har höjts!');
        northchange = `${rantaUpp} (${old_northranta})`;
      }
      if (northranta < old_northranta) {
        console.log('Räntan har sänkts!');
        northchange = `${rantaNer} (${old_northranta})`;
      }
    }
  }
});

/* 2025-07-03 Pausar så länge, playwright tycker inte att siten är säker... Räntan hårdkodad. */
/* 2025-07-12 Siten är tydligen säker igen enligt Playwright. Aktiverar testen igen. */
/* 2026-05-10 Verkar ha slutat med 3 månaders fasräntekonto. */

// test('Multitude Bank', async ({ page }) => {
//   //let multirespons = await page.goto('https://www.multitudebank.se/priser?sc_lang=sv-se');
//   let multirespons = await page.goto('https://www.multitudebank.se/priser');
//   //await page.getByRole('button', { name: 'Accept all' }).click();
//   //await page.getByRole('cell', { name: '3,00%' }).first().click();
//   //await page.getByRole('cell', { name: 'Fast 3 månader' }).click();
//   //await expect(page.locator('h2')).toContainText('Aktuella räntor och bindningstider');
//   if (multirespons) {
//     let status = multirespons.status();
//     let multihbody = await multirespons.text();
//     //console.log('Content:', multihbody);
//     if (multihbody.includes('Sparkonto')) {
//       let multihord = multihbody.indexOf('Fast 3 månader</td><td')
//       let multikollen = multihbody.substring(multihord, multihord+20)
//       multiranta = multihbody.substring(multihord+102, multihord+106)
//       //console.log('Content:', multihbody);
//       //console.log('Index..:', multihord);
//       //console.log('Content:', multikollen);
//       console.log('Multitude Bank');
//       console.log('Fast 3 månaders ränta:', multiranta, '%');
//     }
//   }
// });

/* 20250319: Klarna krånglar, plockar bort denna. Sämsta räntan i vilket fall. */
/* 20250326: Klarna krånglar IGEN, plockar bort denna. Sämsta räntan i vilket fall. */
/* 20250429: Provar att lägga tillbaka Klarna. */
/* 20250430: Klarna krånglar IGEN, plockar bort denna. Fastränte sidan nere. Kör manuellt med 2.00 % */
/* 20250626: Fakead ränta, men med ett klick på räntan. För att ha lita koll... */
/* 29250722: Time'ar ut. plockar bort denna för ett tag. */
/* 20260929: Löst problemet. M h a (newWay .innerHTML()) */

test('Klarna', async ({ page }) => {
  let klarnaresponse = await page.goto('https://www.klarna.com/se/fastkonto/');
  await expect(page.getByRole('table')).toMatchAriaSnapshot(`- paragraph: 3 månader`);
  //await expect(page.getByRole('table')).toMatchAriaSnapshot(`- strong: /\\d+,\\d+%/`);
  let newWay = await page.locator('table').innerHTML();

  if (klarnaresponse) {
    //let status = klarnaresponse.status();
    //console.log('Content:', newWay);
      let klarnaord = newWay.indexOf('<span>3</span>')
      let klarnakollen = newWay.substring(klarnaord, klarnaord+20)
      klarnaranta = newWay.substring(klarnaord+204, klarnaord+208)
      klarnaranta = klarnaranta.replace(',', '.');
      //console.log('Content:', klarnabody);
      //console.log('Index..:', klarnaord);
      //console.log('Content:', klarnakollen);
  }
       console.log('Klarna');
       console.log('Fast 3 månaders ränta:', klarnaranta, '%');

      if (klarnaranta > old_klarnaranta) {
        console.log('Räntan har höjts!');
        klarnachange = `${rantaUpp} (${old_klarnaranta})`;
      }
      if (klarnaranta < old_klarnaranta) {
        console.log('Räntan har sänkts!');
        klarnachange = `${rantaNer} (${old_klarnaranta})`;
      }
});

test('HoistSpar', async ({ page }) => {
  let hoistresponse = await page.goto('https://www.hoistspar.se/borja-spara-hos-oss/jamfor-sparformer/');
  //await page.getByRole('button', { name: 'Accept & Close' }).click();
  //await expect(page.getByRole('rowgroup')).toContainText('Sparkonto Fast');
  if (hoistresponse) {
    let status = hoistresponse.status();
    let hoistbody = await hoistresponse.text();
    //console.log('Content:', hoistbody);
    if (hoistbody.includes('Sparkonto Fast')) {
      let hoisthord = hoistbody.indexOf('<h4>Bindningstid 90 dagar')
      let hoistkollen = hoistbody.substring(hoisthord, hoisthord+20)
      hoistranta = hoistbody.substring(hoisthord+91, hoisthord+95)
      hoistranta = hoistranta.replace(',', '.');
      //console.log('Content:', hoistbody);
      //console.log('Index..:', hoisthord);
      //console.log('Content:', hoistkollen);
      console.log('HoistSpar');
      console.log('Fast 3 månaders ränta:', hoistranta, '%');
      if (hoistranta > old_hoistranta) {
        console.log('Räntan har höjts!');
        hoistchange = `${rantaUpp} (${old_hoistranta})`;
      }
      if (hoistranta < old_hoistranta) {
        console.log('Räntan har sänkts!');
        hoistchange = `${rantaNer} (${old_hoistranta})`;
      }
    }
  }
});

test('Danske Bank', async ({ page }) => {
  let danskresponse = await page.goto('https://danskebank.se/privat/produkter/spara-och-placera/sparkonton/fastranteplacering');
  //await page.getByRole('button', { name: 'OK till alla' }).click();
  //await expect(page.locator('#main-content')).toContainText('Fastränteplacering');
  if (danskresponse) {
    let status = danskresponse.status();
    let danskbody = await danskresponse.text();
    //console.log('Content:', danskbody);
    if (danskbody.includes('>3 månader<')) {
      let danskord = danskbody.indexOf('>3 månader<')
      let danskkollen = danskbody.substring(danskord, danskord+20)
      danskranta = danskbody.substring(danskord+88, danskord+92)
      danskranta = danskranta.replace(',', '.');
      //console.log('Content:', danskbody);
      //console.log('Index..:', danskord);
      //console.log('Content:', danskkollen);
      console.log('Danske Bank');
      console.log('Fast 3 månaders ränta:', danskranta, '%');
      if (danskranta > old_danskranta) {
        console.log('Räntan har höjts!');
        danskchange = `${rantaUpp} (${old_danskranta})`;
      }
      if (danskranta < old_danskranta) {
        console.log('Räntan har sänkts!');
        danskchange = `${rantaNer} (${old_danskranta})`;
      }
    }
  }
});

test('Fedelta', async ({ page }) => {
  let fedeltaresponse = await page.goto('https://fedelta.se/sparkonto');
  //await page.getByRole('button', { name: 'OK till alla' }).click();
  //await expect(page.locator('#main-content')).toContainText('Fastränteplacering');
  if (fedeltaresponse) {
    let status = fedeltaresponse.status();
    let fedeltabody = await fedeltaresponse.text();
    //console.log('Content:', fedeltabody);
    if (fedeltabody.includes('3 mån')) {
      let fedeltakord = fedeltabody.indexOf('3 mån","')
      let fedeltakollen = fedeltabody.substring(fedeltakord, fedeltakord+20)
      fedeltaranta = fedeltabody.substring(fedeltakord+8, fedeltakord+12)
      fedeltaranta = fedeltaranta.replace(',', '.');
      //console.log('Content:', fedeltabody);
      //console.log('Index..:', fedeltakord);
      //console.log('Content:', fedeltakollen);
      console.log('Fedelta');
      console.log('Fast 3 månaders ränta:', fedeltaranta, '%');
      if (fedeltaranta > old_fedeltaranta) {
        console.log('Räntan har höjts!');
        fedeltachange = `${rantaUpp} (${old_fedeltaranta})`;
      }
      if (fedeltaranta < old_fedeltaranta) {
        console.log('Räntan har sänkts!');
        fedeltachange = `${rantaNer} (${old_fedeltaranta})`;
      }
    }
  }
});

test('Arktika Spar', async ({ page }) => {
  let arktikaresponse = await page.goto('https://www.arktikaspar.se/');
  //await page.getByRole('button', { name: 'OK till alla' }).click();
  //await expect(page.locator('#main-content')).toContainText('Fastränteplacering');
  if (arktikaresponse) {
    let status = arktikaresponse.status();
    let arktikabody = await arktikaresponse.text();
    //console.log('Content:', arktikabody);
    if (arktikabody.includes('3 mån')) {
      let arktikakord = arktikabody.indexOf('3 månader')
      let arktikakollen = arktikabody.substring(arktikakord, arktikakord+20)
      arktikaranta = arktikabody.substring(arktikakord+97, arktikakord+101)
      arktikaranta = arktikaranta.replace(',', '.');
      //String to number conversion for main interest rate
      const number1 = Number(arktikaranta);
      //console.log('Content:', arktikabody);
      //console.log('Index..:', arktikakord);
      //console.log('Content:', arktikakollen);
      
      //Bonus steget.
      let bonusarktikaranta = arktikabody.substring(arktikakord+176, arktikakord+180)
      bonusarktikaranta = bonusarktikaranta.replace(',', '.');
      
      //String to number conversion for bonus
      const number2 = Number(bonusarktikaranta);

      console.log('Arktika Spar');
      console.log('Fast 3 månaders ränta:', arktikaranta, '%');
      console.log('Bonus................:', bonusarktikaranta, '%');
      let tempvidarktikaranta = number1 + number2;
      console.log('Ränta + Bonus........:', tempvidarktikaranta, '%');

      //Number to string conversion for vidarktikaranta
      vidarktikaranta = tempvidarktikaranta.toString();
      console.log('Ränta + Bonus String.:', vidarktikaranta, '%');

      //Urräntan
      if (arktikaranta > old_arktikaranta) {
        console.log('Räntan har höjts!');
        arktikachange = `${rantaUpp} (${old_arktikaranta})`;
      }
      if (arktikaranta < old_arktikaranta) {
        console.log('Räntan har sänkts!');
        arktikachange = `${rantaNer} (${old_arktikaranta})`;
      }

      //Urräntan + bonus
      if (vidarktikaranta > old_vidarktikaranta) {
        console.log('Räntan har höjts!');
        vidarktikachange = `${rantaUpp} (${old_vidarktikaranta})`;
      }
      if (vidarktikaranta < old_vidarktikaranta) {
        console.log('Räntan har sänkts!');
        vidarktikachange = `${rantaNer} (${old_vidarktikaranta})`;
      }      
    }
  }
});

test('Brixo', async ({ page }) => {
  let brixoresponse = await page.goto('https://brixo.se/sparkonto/');
  //await page.getByRole('button', { name: 'OK till alla' }).click();
  //await expect(page.locator('#main-content')).toContainText('Fastränteplacering');
  if (brixoresponse) {
    let status = brixoresponse.status();
    let brixobody = await brixoresponse.text();
    //console.log('Content:', brixobody);
    if (brixobody.includes('3 mån')) {
      let brixokord = brixobody.indexOf('</span>3 månader:')
      let brixokollen = brixobody.substring(brixokord, brixokord+20)
      brixoranta = brixobody.substring(brixokord+18, brixokord+22)
      brixoranta = brixoranta.replace(',', '.');
      //console.log('Content:', brixobody);
      //console.log('Index..:', brixokord);
      //console.log('Content:', brixokollen);
      console.log('Brixo');
      console.log('Fast 3 månaders ränta:', brixoranta, '%');
      if (brixoranta > old_brixoranta) {
        console.log('Räntan har höjts!');
        brixochange = `${rantaUpp} (${old_brixoranta})`;
      }
      if (brixoranta < old_brixoranta) {
        console.log('Räntan har sänkts!');
        brixochange = `${rantaNer} (${old_brixoranta})`;
      }
    }
  }
});

test('Ekobanken', async ({ page }) => {
  let ekobankenresponse = await page.goto('https://www.ekobanken.se/hem/privat/aktuella-rantor');
  //await page.getByRole('button', { name: 'OK till alla' }).click();
  //await expect(page.locator('#main-content')).toContainText('Fastränteplacering');
  if (ekobankenresponse) {
    let status = ekobankenresponse.status();
    let ekobankbody = await ekobankenresponse.text();
    //console.log('Content:', ekobankbody);
    if (ekobankbody.includes('konto')) {
      let ekobankkord = ekobankbody.indexOf('uppsägningstid 1-9 mån')
      let ekobankkollen = ekobankbody.substring(ekobankkord, ekobankkord+20)
      ekoranta = ekobankbody.substring(ekobankkord+126, ekobankkord+130)
      ekoranta = ekoranta.replace(',', '.');
      //console.log('Content:', ekobankbody);
      //console.log('Index..:', ekobankkord);
      //console.log('Content:', ekobankkollen);
      console.log('Ekobanken');
      console.log('Fast 3 månaders ränta:', ekoranta, '%');
      if (ekoranta > old_ekoranta) {
        console.log('Räntan har höjts!');
        ekochange = `${rantaUpp} (${old_ekoranta})`;
      }
      if (ekoranta < old_ekoranta) {
        console.log('Räntan har sänkts!');
        ekochange = `${rantaNer} (${old_ekoranta})`;
      }
    }
  }
});

test('Landshypotek', async ({ page }) => {
  let landshypotekresponse = await page.goto('https://www.landshypotek.se/spara-privat/fastranteerbjudande/');
  //await page.getByRole('button', { name: 'OK till alla' }).click();
  //await expect(page.locator('#main-content')).toContainText('Fastränteplacering');
  if (landshypotekresponse) {
    let status = landshypotekresponse.status();
    let landshypotekbody = await landshypotekresponse.text();
    //console.log('Content:', landshypotekbody);
    if (landshypotekbody.includes('konto')) {
      let landshypotekkord = landshypotekbody.indexOf('<p>3 m&aring;nader</p>')
      let landshypotekkollen = landshypotekbody.substring(landshypotekkord, landshypotekkord+20)
      landsranta = landshypotekbody.substring(landshypotekkord+71, landshypotekkord+75)
      landsranta = landsranta.replace(',', '.');
      //console.log('Content:', landshypotekbody);
      //console.log('Index..:', landshypotekkord);
      //console.log('Content:', landshypotekkollen);
      console.log('Landshypotek');
      console.log('Fast 3 månaders ränta:', landsranta, '%');
      if (landsranta > old_landsranta) {
        console.log('Räntan har höjts!');
        landschange = `${rantaUpp} (${old_landsranta})`;
      }
      if (landsranta < old_landsranta) {
        console.log('Räntan har sänkts!');
        landschange = `${rantaNer} (${old_landsranta})`;
      }
    }
  }
});

test('Myntro', async ({ page }) => {
  let myntroresponse = await page.goto('https://myntrosavings.se/');
  //await page.getByRole('button', { name: 'OK till alla' }).click();
  //await expect(page.locator('#main-content')).toContainText('Fastränteplacering');
  if (myntroresponse) {
    let status = myntroresponse.status();
    let myntrobody = await myntroresponse.text();
    //console.log('Content:', myntrobody);
    if (myntrobody.includes('konto')) {
      let myntrokord = myntrobody.indexOf('3 mån')
      let myntrokollen = myntrobody.substring(myntrokord, myntrokord+20)
      myntroranta = myntrobody.substring(myntrokord+36, myntrokord+40)
      myntroranta = myntroranta.replace(',', '.');
      //console.log('Content:', myntrobody);
      //console.log('Index..:', myntrokord);
      //console.log('Content:', myntrokollen);
      console.log('Myntro');
      console.log('Fast 3 månaders ränta:', myntroranta, '%');
      if (myntroranta > old_myntroranta) {
        console.log('Räntan har höjts!');
        myntrochange = `${rantaUpp} (${old_myntroranta})`;
      }
      if (myntroranta < old_myntroranta) {
        console.log('Räntan har sänkts!');
        myntrochange = `${rantaNer} (${old_myntroranta})`;
      }
    }
  }
});

test('PRA Spar', async ({ page }) => {
  let prasparresponse = await page.goto('https://praspar.se/');
  //await page.getByRole('button', { name: 'OK till alla' }).click();
  await expect(page.locator('#content')).toContainText('Aktuell ränta');
  await page.waitForTimeout(2000);
  await page.getByRole('button', { name: 'Visa nästa konto' }).click();
  await expect(page.locator('#pra-rate-name')).toContainText('Sparkonto Fast 3 månader');
  await expect(page.locator('#pra-rate-big')).toMatchAriaSnapshot(`- text: /\\d+,\\d+%/`);
  let newWay = await page.locator('#pra-rate-big').innerHTML();
  if (prasparresponse) {
    let status = prasparresponse.status();
    let prasparbody = await prasparresponse.text();
    //console.log('Content:', prasparbody);
    console.log('Index..:', newWay);
    prasparranta = newWay.substring(0, 4);
    if (prasparbody.includes('konto')) {
      let prasparkord = prasparbody.indexOf("id: 'fast-3-months'")
      let prasparkollen = prasparbody.substring(prasparkord, prasparkord+20)
      //prasparranta = prasparbody.substring(prasparkord+35, prasparkord+39)
      prasparranta = prasparranta.replace(',', '.');
      //console.log('Content:', prasparbody);
      //console.log('Index..:', prasparkord);
      //console.log('Content:', prasparkollen);
      console.log('PRA Spar');
      console.log('Fast 3 månaders ränta:', prasparranta, '%');
      if (prasparranta > old_prasparranta) {
        console.log('Räntan har höjts!');
        prasparchange = `${rantaUpp} (${old_prasparranta})`;
      }
      if (prasparranta < old_prasparranta) {
        console.log('Räntan har sänkts!');
        prasparchange = `${rantaNer} (${old_prasparranta})`;
      }
    }
  }
});

test('SevenDay Bank', async ({ page }) => {
  let sevendayresponse = await page.goto('https://www.sevenday.se/');
  //await page.getByRole('button', { name: 'OK till alla' }).click();
  //await expect(page.locator('#main-content')).toContainText('Fastränteplacering');
  if (sevendayresponse) {
    let status = sevendayresponse.status();
    let sevendaybody = await sevendayresponse.text();
    //console.log('Content:', sevendaybody);
    if (sevendaybody.includes('konto')) {
      let sevendaykord = sevendaybody.indexOf('<span class="title">SevenDay 3 mån')
      let sevendaykollen = sevendaybody.substring(sevendaykord, sevendaykord+20)
      sevendayranta = sevendaybody.substring(sevendaykord+74, sevendaykord+78)
      sevendayranta = sevendayranta.replace(',', '.');
      //console.log('Content:', sevendaybody);
      //console.log('Index..:', sevendaykord);
      //console.log('Content:', sevendaykollen);
      console.log('SevenDay Bank');
      console.log('Fast 3 månaders ränta:', sevendayranta, '%');
      if (sevendayranta > old_sevendayranta) {
        console.log('Räntan har höjts!');
        sevendaychange = `${rantaUpp} (${old_sevendayranta})`;
      }
      if (sevendayranta < old_sevendayranta) {
        console.log('Räntan har sänkts!');
        sevendaychange = `${rantaNer} (${old_sevendayranta})`;
      }
    }
  }
});

test('Sparbanken Spira', async ({ page }) => {
  let sparspiraresponse = await page.goto('https://www.sparbankenspira.se/privat/spara-och-placera/fastrantekonto.html');
  //await page.getByRole('button', { name: 'OK till alla' }).click();
  //await expect(page.locator('#main-content')).toContainText('Fastränteplacering');
  if (sparspiraresponse) {
    let status = sparspiraresponse.status();
    let sparspirabody = await sparspiraresponse.text();
    //console.log('Content:', sparspirabody);
    if (sparspirabody.includes('konto')) {
      let sparspirakord = sparspirabody.indexOf('<td>3 mån</td>')
      let sparspirakollen = sparspirabody.substring(sparspirakord, sparspirakord+20)
      sparspiraranta = sparspirabody.substring(sparspirakord+18, sparspirakord+22)
      sparspiraranta = sparspiraranta.replace(',', '.');
      //console.log('Content:', sparspirabody);
      //console.log('Index..:', sparspirakord);
      //console.log('Content:', sparspirakollen);
      console.log('Sparbanken Spira');
      console.log('Fast 3 månaders ränta:', sparspiraranta, '%');
      if (sparspiraranta > old_sparspiraranta) {
        console.log('Räntan har höjts!');
        sparspirachange = `${rantaUpp} (${old_sparspiraranta})`;
      }
      if (sparspiraranta < old_sparspiraranta) {
        console.log('Räntan har sänkts!');
        sparspirachange = `${rantaNer} (${old_sparspiraranta})`;
      }
    }
  }
});

test('Ålandsbanken', async ({ page }) => {
  let alandresponse = await page.goto('https://www.alandsbanken.se/banktjanster/konton/fastrantekonto');
  //await page.getByRole('button', { name: 'OK till alla' }).click();
  //await expect(page.locator('#main-content')).toContainText('Fastränteplacering');
  if (alandresponse) {
    let status = alandresponse.status();
    let alandbody = await alandresponse.text();
    //console.log('Content:', alandbody);
    if (alandbody.includes('konto')) {
      let alandkord = alandbody.indexOf('Fasträntekonto 3 mån</td><td>')
      let alandkollen = alandbody.substring(alandkord, alandkord+20)
      alandranta = alandbody.substring(alandkord+29, alandkord+33)
      alandranta = alandranta.replace(',', '.');
      //console.log('Content:', alandbody);
      //console.log('Index..:', alandkord);
      //console.log('Content:', alandkollen);
      console.log('Ålandsbanken');
      console.log('Fast 3 månaders ränta:', alandranta, '%');
      if (alandranta > old_alandranta) {
        console.log('Räntan har höjts!');
        alandchange = `${rantaUpp} (${old_alandranta})`;
      }
      if (alandranta < old_alandranta) {
        console.log('Räntan har sänkts!');
        alandchange = `${rantaNer} (${old_alandranta})`;
      }
    }
  }
});

test('Zaver', async ({ page }) => {
  let zaverresponse = await page.goto('https://www.zaver.com/sv-se/privat/sparrantor');
  await expect(page.locator('#SE_FIX_3M')).toMatchAriaSnapshot(`- text: /\\d+,\\d+ %/`);

  let newWay = await page.locator('#SE_FIX_3M').innerHTML();
  if (zaverresponse) {
    //console.log('Content:', newWay);
      zaverranta = newWay.substring(0, +4)
      zaverranta = zaverranta.replace(',', '.');
      //console.log('Content:', zaverbody);
      //console.log('Index..:', zaverord);
      //console.log('Content:', zaverkollen);
      console.log('Zaver');
      console.log('Fast 3 månaders ränta:', zaverranta, '%');

      if (zaverranta > old_zaverranta) {
        console.log('Räntan har höjts!');
        zaverchange = `${rantaUpp} (${old_zaverranta})`;
      }
      if (zaverranta < old_zaverranta) {
        console.log('Räntan har sänkts!');
        zaverchange = `${rantaNer} (${old_zaverranta})`;
      }
  }
});

test('Volvofinans', async ({ page }) => {
  let volvoresponse = await page.goto('https://www.volvofinans.se/privat/spara/fastrantekonto/');
  await page.getByRole('button', { name: 'Tillåt alla cookies' }).click();
  await page.getByRole('cell', { name: '3 månader' }).click();
  await page.getByRole('cell', { name: '2,50%' }).click();
  //console.log(volvoresponse?.status());
  //console.log(volvoresponse);

  await expect(page.locator('#main')).toMatchAriaSnapshot(`
    - heading "Aktuell ränta på fasträntekonto" [level=2]
    - paragraph: Välj om du vill binda pengarna i 3 eller 6 månader. Räntan fastställs när du öppnar kontot och är sedan densamma under hela bindningstiden.
    - table:
      - rowgroup:
        - row "Bindningstid Fast årsränta":
          - cell "Bindningstid":
            - strong: Bindningstid
          - cell "Fast årsränta":
            - strong: Fast årsränta
        - row /3 månader \\d+,\\d+%/:
          - cell "3 månader":
            - strong: 3 månader
          - cell /\\d+,\\d+%/:
            - text: ""
            - strong
        - row /6 månader \\d+,\\d+%/:
          - cell "6 månader":
            - strong: 6 månader
          - cell /\\d+,\\d+%/
    - paragraph
    - list:
      - listitem: Spara med full koll på räntan under bindningstiden.
      - listitem: /Välj att binda minst \\d+ \\d+ kronor med möjlighet till högre ränta i 3 eller 6 månader\\./
      - listitem: Efter bindningstiden förs dina sparpengar och intjänad ränta automatiskt tillbaka till ditt rörliga sparkonto.
    `);

    let newWay = await page.locator('#main').innerHTML();
    //console.log('Index..:', newWay);
    let volvoord = newWay.indexOf('3 månader</strong></td><td>')
      volvoranta = newWay.substring(volvoord+27, volvoord+31)
      volvoranta = volvoranta.replace(',', '.');
      console.log('Volvofinans');
      console.log('Fast 3 månaders ränta:', volvoranta, '%');
      if (volvoranta > old_volvoranta) {
        console.log('Räntan har höjts!');
        volvochange = `${rantaUpp} (${old_volvoranta})`;
      }
      if (volvoranta < old_volvoranta) {
        console.log('Räntan har sänkts!');
        volvochange = `${rantaNer} (${old_volvoranta})`;
      }
});

test('Sammanställning', async () => {
  console.log('Sammanställning...');
  //console.log('');
  console.log('Lea Bank');
  console.log('Fast 1 månaders ränta:', learanta, '%');
  console.log('');
  console.log('Moank');
  console.log('Fast 3 månaders ränta:', moankranta, '%');
  console.log('');
  console.log('Bluestep Bank');
  console.log('Fast 3 månaders ränta:', blueranta, '%');
  console.log('');
  console.log('EP Bank (Erik Penser)');
  console.log('Fast 3 månaders ränta:', epranta, '%');
  console.log('');
  console.log('Resurs Bank');
  console.log('Sparkont Max ränta:', resursranta, '%');
  console.log('');
  console.log('Nordiska Kreditmarknadsbolaget');
  console.log('Fast 3 månaders ränta:', nordiskaranta, '%');
  console.log('');
  console.log('Nordiska 2 Kreditmarknadsbolaget');
  console.log('Fast 2 månaders ränta:', nordiska2ranta, '%');
  console.log('');  
  console.log('MedMera Bank');
  console.log('Fast 3 månaders ränta:', medranta, '%');
  console.log('');
  console.log('SBAB');
  console.log('Fast 3 månaders ränta:', sbabranta, '%');
  console.log('');
  console.log('Skandia Bank');
  console.log('Fast 3 månaders ränta:', Skandiaranta, '%');
  console.log('');
  console.log('Swedbank');
  console.log('Fast 3 månaders ränta:', swedbankranta, '%');
  console.log('');
  console.log('Handelsbanken');
  console.log('Fast 3 månaders ränta:', shbranta, '%');
  console.log('');
  console.log('Nordea');
  console.log('Fast 3 månaders ränta:', nordearanta, '%');
  console.log('');
  console.log('SEB');
  console.log('Fast 3 månaders ränta:', sebranta, '%');
  console.log('');
  console.log('Länsförsäkringar Bank');
  console.log('Fast 3 månaders ränta:', lansfranta, '%');
  console.log('');
  console.log('Collector');
  console.log('Fast 3 månaders ränta:', collectorranta, '%');
  console.log('');
  console.log('Marginalen Bank');
  console.log('Fast 3 månaders ränta:', marginalranta, '%');
  console.log('');
  console.log('Qliro');
  console.log('Fast 3 månaders ränta:', qlirokranta, '%');
  console.log('');
  console.log('Coeli');
  console.log('Fast 3 månaders ränta:', coelikranta, '%');
  console.log('');
  console.log('Svea Bank');
  console.log('Fast 3 månaders ränta:', svearanta, '%');
  console.log('');
  console.log('Qred Bank');
  console.log('Fast 3 månaders ränta:', qredranta, '%');
  console.log('');
  console.log('Nstart');
  console.log('Fast 3 månaders ränta:', nstartranta, '%');
  console.log('');
  console.log('Sparbanken Syd');
  console.log('Fast 3 månaders ränta:', sparsydranta, '%');
  console.log('');
  console.log('Borgo');
  console.log('Fast 3 månaders ränta:', borgoranta, '%');
  console.log('');
  /* 2026-06-10 Dom har stoppat in räntan i en .pdf. */
  // console.log('Brocc');
  // console.log('Fast 3 månaders ränta:', broccranta, '%');
  // console.log('');
  console.log('JAK');
  console.log('Fast 3 månaders ränta:', jakranta, '%');
  console.log('');
  console.log('Aros Kapital');
  console.log('Fast 3 månaders ränta:', arosranta, '%');
  console.log('');
  console.log('Serafim Finans');
  console.log('Fast 3 månaders ränta:', serafimranta, '%');
  console.log('');
  console.log('Froda');
  console.log('Fast 3 månaders ränta:', frodaranta, '%');
  console.log('');
  console.log('Northmill Bank');
  console.log('Fast 3 månaders ränta:', northranta, '%');
  console.log('');
  /* 2026-05-10 Verkar ha slutat med 3 månaders fasräntekonto. */
  // console.log('Multitude Bank');
  // console.log('Fast 3 månaders ränta:', multiranta, '%');
  // console.log('');
  console.log('Klarna');
  console.log('Fast 3 månaders ränta:', klarnaranta, '%');
  console.log('');
  console.log('HoistSpar');
  console.log('Fast 3 månaders ränta:', hoistranta, '%');
  console.log('');
  console.log('Danske Bank');
  console.log('Fast 3 månaders ränta:', danskranta, '%');
  console.log('');
  console.log('Fedelta');
  console.log('Fast 3 månaders ränta:', fedeltaranta, '%');
  console.log('');
  console.log('Arktika Spar');
  console.log('Fast 3 månaders ränta:', arktikaranta, '%');
  console.log('');
  console.log('Arktika Spar + Bonus');
  console.log('Fast 3 månaders ränta:', vidarktikaranta, '%');
  console.log('');
  console.log('Brixo');
  console.log('Fast 3 månaders ränta:', brixoranta, '%');
  console.log('');
  console.log('Ekobanken');
  console.log('Fast 3 månaders ränta:', ekoranta, '%');
  console.log('');  
  console.log('Landshypotek');
  console.log('Fast 3 månaders ränta:', landsranta, '%');
  console.log('');
  console.log('Myntro');
  console.log('Fast 3 månaders ränta:', myntroranta, '%');
  console.log('');
  console.log('PRA Spar');
  console.log('Fast 3 månaders ränta:', prasparranta, '%');
  console.log('');
  console.log('SevenDay Bank');
  console.log('Fast 3 månaders ränta:', sevendayranta, '%');
  console.log('');
  console.log('Sparbanken Spira');
  console.log('Fast 3 månaders ränta:', sparspiraranta, '%');
  console.log('');
  console.log('Ålandsbanken');
  console.log('Fast 3 månaders ränta:', alandranta, '%');
  console.log('');
  console.log('Zaver');
  console.log('Fast 3 månaders ränta:', zaverranta, '%');
  console.log('');
  console.log('Volvofinans');
  console.log('Fast 3 månaders ränta:', volvoranta, '%');
  console.log('');       
  // ...
});

test('Sorterat', async () => {
  console.log('Sortering... index.html')

  interface Banks{
    banknamn: string;
    bank: string;
    ranta: number;
    change: string;
  }

  const bankarr: Banks[] = [
    { banknamn: 'Lea Bank', bank: `<a href="https://leabank.se/spara/sparkonto-plus" target="_blank">Lea Bank</a> ${varjeManad} ${trettioEn}`, ranta: learanta, change: leachange },
    { banknamn: 'Moank', bank: `<a href="https://www.moank.se/spara-pengar" target="_blank">Moank</a>`, ranta: moankranta, change: moankchange },
    { banknamn: 'Bluestep Bank', bank: `<a href="https://www.bluestep.se/spara/fast-ranta/" target="_blank">Bluestep Bank</a>`, ranta: blueranta, change: bluechange },
    { banknamn: 'EP Bank', bank: `<a href="https://www.epbank.se/spar/oversikt/" target="_blank">EP Bank</a>`, ranta: epranta, change: epchange },
    { banknamn: 'Resurs Bank', bank: `<a href="https://www.resursbank.se/sparkonto/sparkonto-flex" target="_blank">Resurs</a> ${sparKonto}`, ranta: resursranta, change: resurschange },
    { banknamn: 'Nordiska', bank: `<a href="https://www.nordiska.se/spara/" target="_blank">Nordiska</a>`, ranta: nordiskaranta, change: nordiskachange},
    { banknamn: 'Nordiska2', bank: `<a href="https://www.nordiska.se/spara/" target="_blank">Nordiska (2 mån)</a>`, ranta: nordiska2ranta, change: nordiska2change},
    { banknamn: 'MedMera Bank', bank: `<a href="https://medmerabank.se/spara/fastrantekonto" target="_blank">MedMera Bank</a>`, ranta: medranta, change: medchange},
    { banknamn: 'SBAB', bank: `<a href="https://www.sbab.se/1/privat/spara/sparkonto/fastrantekonto.html?content=second" target="_blank">SBAB</a> ${autoForlang}`, ranta: sbabranta, change: sbabchange},
    { banknamn: 'Skandia Bank', bank: `<a href="https://www.skandia.se/vardagstjanster/konton-kort/fastrantekonto/" target="_blank">Skandia</a>`, ranta: Skandiaranta, change: Skandiachange},
    { banknamn: 'Swedbank', bank: `<a href="https://www.swedbank.se/privat/spara-och-placera/sparkonton/fastrantekonto.html" target="_blank">Swedbank</a> ${autoForlang}`, ranta: swedbankranta, change: swedbankchange},
    { banknamn: 'Nordea', bank: `<a href="https://www.nordea.se/privat/produkter/spara-investera/sparkonton/fastrantekonto.html" target="_blank">Nordea</a> ${autoForlang}`, ranta: nordearanta, change: nordeachange},
    { banknamn: 'Handelsbanken', bank: `<a href="https://www.handelsbanken.se/sv/privat/spara/sparkonton-och-rantor" target="_blank">Handelsbanken</a> ${autoForlang}`, ranta: shbranta, change: shbchange},
    { banknamn: 'SEB', bank: `<a href="https://seb.se/privat/spara-och-investera/sparkonto-och-depa/placeringskonto?icmp=sebsep_enklaspar_rb_x_placeringskonto#sparkonto" target="_blank">SEB</a> ${autoForlang}`, ranta: sebranta, change: sebchange},
    { banknamn: 'Länsförsäkringar', bank: `<a href="https://www.lansforsakringar.se/stockholm/privat/bank/spara/alla-konton-for-sparande/fastrantekonto/" target="_blank">Länsförsäkringar</a>`, ranta: lansfranta, change: lansfchange},
    { banknamn: 'Collector', bank: `<a href="https://www.collector.se/spara-pengar/aktuella-sparrantor/" target="_blank">Collector</a>`, ranta: collectorranta, change: collectorchange},
    { banknamn: 'Marginalen Bank', bank: `<a href="https://www.marginalen.se/privat/banktjanster/spara/fastrantekonto/" target="_blank">Marginalen Bank</a>`, ranta: marginalranta, change: marginalchange},
    { banknamn: 'Qliro', bank: `<a href="https://www.qliro.com/sv-se/spara" target="_blank">Qliro</a>`, ranta: qlirokranta, change: qlirochange},
    { banknamn: 'Coeli', bank: `<a href="https://coeli.se/spara/" target="_blank">Coeli</a>`, ranta: coelikranta, change: coelichange},
    { banknamn: 'Svea Bank', bank: `<a href="https://www.svea.com/sv-se/privat/spara/fastr%C3%A4ntekonto" target="_blank">Svea</a>`, ranta: svearanta, change: sveachange},
    { banknamn: 'Qred Bank', bank: `<a href="https://www.qred.se/sparkonto" target="_blank">Qred Bank</a>`, ranta: qredranta, change: qredchange},
    { banknamn: 'Plus 1 (Nstart)', bank: `<a href="https://www.plus1.com/" target="_blank">Plus 1</a>`, ranta: nstartranta, change: nstartchange},
    { banknamn: 'Sparbanken Syd', bank: `<a href="https://www.sparbankensyd.se/sv/privat/vara-tjanster/spara/sparkonto" target="_blank">Sparbanken Syd</a> ${autoForlang}`, ranta: sparsydranta, change: sparsydchange},
    { banknamn: 'Borgo', bank: `<a href="https://www.borgohypotek.se/sparkonto#privatpersoner" target="_blank">Borgo</a>`, ranta: borgoranta, change: borgochange},
    //{ banknamn: 'Brocc', bank: `<a href="https://brocc.se/spara" target="_blank">Brocc</a> &#128198;', ranta: broccranta},
    { banknamn: 'JAK Medlemsbank', bank: `<a href="https://www.jak.se/spara-placera/oppna-konto/" target="_blank">JAK Medlemsbank</a>`, ranta: jakranta, change: jakchange},
    { banknamn: 'Aros Kapital', bank: `<a href="https://aroskapital.se/tjanst/spara-privat/" target="_blank">Aros Kapital</a>`, ranta: arosranta, change: aroschange},
    { banknamn: 'Serafim Finans', bank: `<a href="https://serafimfinans.se/spara" target="_blank">Serafim Finans</a>`, ranta: serafimranta, change: serafimchange},
    { banknamn: 'Froda', bank: `<a href="https://www.froda.se/sparkonto" target="_blank">Froda</a>`, ranta: frodaranta, change: frodachange},
    { banknamn: 'Northmill Bank', bank: `<a href="https://www.northmill.com/se/spara/fastrantekonto/" target="_blank">Northmill Bank</a>`, ranta: northranta, change: northchange},
    //{ banknamn: 'Multitude Bank', bank: `<a href="https://www.multitudebank.se/priser?sc_lang=sv-se" target="_blank">Multitude Bank</a>`, ranta: multiranta},
    { banknamn: 'Klarna', bank: `<a href="https://www.klarna.com/se/fastkonto/" target="_blank">Klarna</a>`, ranta: klarnaranta, change: klarnachange},
    { banknamn: 'HoistSpar', bank: `<a href="https://www.hoistspar.se/borja-spara-hos-oss/jamfor-sparformer/" target="_blank">HoistSpar</a>`, ranta: hoistranta, change: hoistchange},
    { banknamn: 'Danske Bank', bank: `<a href="https://danskebank.se/privat/produkter/spara-och-placera/sparkonton/fastranteplacering" target="_blank">Danske Bank</a>`, ranta: danskranta, change: danskchange},
    { banknamn: 'Fedelta', bank: `<a href="https://fedelta.se/sparkonto" target="_blank">Fedelta</a>`, ranta: fedeltaranta, change: fedeltachange},
    { banknamn: 'Brixo', bank: `<a href="https://brixo.se/sparkonto/" target="_blank">Brixo</a>`, ranta: brixoranta, change: brixochange},
    { banknamn: 'Ekobanken', bank: `<a href="https://www.ekobanken.se/hem/privat/aktuella-rantor" target="_blank">Ekobanken</a>`, ranta: ekoranta, change: ekochange},
    { banknamn: 'Landshypotek', bank: `<a href="https://www.landshypotek.se/spara-privat/fastranteerbjudande/" target="_blank">Landshypotek</a>`, ranta: landsranta, change: landschange},
    { banknamn: 'Myntro', bank: `<a href="https://myntrosavings.se/" target="_blank">Myntro</a>`, ranta: myntroranta, change: myntrochange},
    { banknamn: 'PRA Spar', bank: `<a href="https://praspar.se/" target="_blank">PRA Spar</a> ${autoForlang}`, ranta: prasparranta, change: prasparchange},
    { banknamn: 'SevenDay Bank', bank: `<a href="https://www.sevenday.se/" target="_blank">SevenDay Bank</a>`, ranta: sevendayranta, change: sevendaychange},
    { banknamn: 'Sparbanken Spira', bank: `<a href="https://www.sparbankenspira.se/privat/spara-och-placera/fastrantekonto.html" target="_blank">Sparbanken Spira</a> ${autoForlang}`, ranta: sparspiraranta, change: sparspirachange},   
    { banknamn: 'Arktika Spar', bank: `<a href="https://www.arktikaspar.se/" target="_blank">Arktika Spar</a> ${autoForlang} ${bonus}`, ranta: arktikaranta, change: arktikachange},
    { banknamn: 'Arktika Spar + Bonus', bank: `<a href="https://www.arktikaspar.se/" target="_blank">Arktika Spar + Bonus</a> ${bonus}`, ranta: vidarktikaranta, change: vidarktikachange},
    { banknamn: 'Ålandsbanken', bank: `<a href="https://www.alandsbanken.se/banktjanster/konton/fastrantekonto" target="_blank">Ålandsbanken</a>`, ranta: alandranta, change: alandchange},
    { banknamn: 'Zaver', bank: `<a href="https://www.zaver.com/sv-se/privat/sparrantor" target="_blank">Zaver</a>`, ranta: zaverranta, change: zaverchange},
    { banknamn: 'Volvofinans', bank: `<a href="https://www.volvofinans.se/privat/spara/fastrantekonto/" target="_blank">Volvofinans</a>`, ranta: volvoranta, change: volvochange},
  ];
  
  bankarr.sort((a,b) => {
    if (b.ranta < a.ranta) return -1;
    if (b.ranta > a.ranta) return 1;
    if (a.banknamn < b.banknamn) return -1;
    if (a.banknamn > b.banknamn) return 1;
    return 0;
  });

  let antalBanker: any;
  antalBanker = (bankarr.length);
  console.log('Antal banker:', bankarr.length);
  console.log('Bank:', bankarr[0].bank, 'Ränta %:', bankarr[0].ranta);
  console.log(bankarr[1].ranta);
  console.log(bankarr[2]);

  console.log(bankarr);

  let exempelBelopp = 100000;
  let outputFile = 'indexOld.html';
  fs.writeFileSync(outputFile, '<!DOCTYPE html>\n');
  fs.appendFileSync(outputFile, '<html>\n');
  fs.appendFileSync(outputFile, '<head>\n');
  fs.appendFileSync(outputFile, '<title>Sparguiden fasträntekonto 3 månader</title>\n');
  fs.appendFileSync(outputFile, '<meta name="description" content="Listar bästa räntan för fasträntekonto 3 månader">\n');
  fs.appendFileSync(outputFile, '<meta name="keywords" content="Sparguiden, Sparguid, Ränta, Räntor, Fasträntekonto, Sparkonto, 3 månader">\n');
  fs.appendFileSync(outputFile, '<meta name="author" content="Matt Clayton">\n');
  fs.appendFileSync(outputFile, '<meta name="viewport" content="width=device-width, initial-scale=1">\n');
  fs.appendFileSync(outputFile, '<style>\n');
  fs.appendFileSync(outputFile, 'body {font-family: Arial;}\n');
  fs.appendFileSync(outputFile, 'table {\n');
  fs.appendFileSync(outputFile, '  border-collapse: collapse;\n');
  fs.appendFileSync(outputFile, '  border-spacing: 0;\n');
  fs.appendFileSync(outputFile, '  width: 100%;\n');
  fs.appendFileSync(outputFile, '  border: 1px solid #ddd;\n');
  fs.appendFileSync(outputFile, '}\n');
  fs.appendFileSync(outputFile, 'th, td {\n');
  fs.appendFileSync(outputFile, '  text-align: left;\n');
  fs.appendFileSync(outputFile, '  padding: 4px;');
  fs.appendFileSync(outputFile, '}\n');
  fs.appendFileSync(outputFile, 'tr:nth-child(even){background-color: #f2f2f2}\n');
  fs.appendFileSync(outputFile, '</style>\n');
  fs.appendFileSync(outputFile, '</head>\n');
  fs.appendFileSync(outputFile, '<body>\n');
  fs.appendFileSync(outputFile, `<h2><span style='font-size:30px;'>&#128200;</span> Sparguiden ${fullDate}</h2>\n`);
  fs.appendFileSync(outputFile, '<p>Bästa 3 månaders fasträntekontot just nu. Listan tas fram 2 gånger per dag, morgon och kväll, måndag - fredag. (Funkar oftast.) Se det som en kvartalsutdelande aktie.</p>\n');
  fs.appendFileSync(outputFile, '<div style="overflow-x:auto;">\n');
  fs.appendFileSync(outputFile, '  <table>\n');
  fs.appendFileSync(outputFile, '    <tr>\n');
  fs.appendFileSync(outputFile, '      <th>Bank &#127974;<br>Fasträntekonto 3 månader</th>\n');
  fs.appendFileSync(outputFile, '      <th>Ränta %</th>\n');
  fs.appendFileSync(outputFile, `      <th>Kvartal (netto)<br>Ex. ${exempelBelopp} kr</th>\n`);
  fs.appendFileSync(outputFile, `      <th>Dag (netto)<br>Ex. ${exempelBelopp} kr</th>\n`);
  fs.appendFileSync(outputFile, '    </tr>\n');

  let outputFile2 = 'index.html';
  fs.writeFileSync(outputFile2, '<!DOCTYPE html>\n');
  fs.appendFileSync(outputFile2, '<html>\n');
  fs.appendFileSync(outputFile2, '<head>\n');
  fs.appendFileSync(outputFile2, '<title>Sparguiden fasträntekonto 3 månader</title>\n');
  fs.appendFileSync(outputFile2, '<link rel="icon" type="image/png" href="favicon.png">\n');
  fs.appendFileSync(outputFile2, '<meta charset="UTF-8">\n');
  fs.appendFileSync(outputFile2, '<meta name="description" content="Listar bästa räntan för fasträntekonto 3 månader">\n');
  fs.appendFileSync(outputFile2, '<meta name="keywords" content="Sparguiden, Sparguid, Ränta, Räntor, Fasträntekonto, Sparkonto, 3 månader">\n');
  fs.appendFileSync(outputFile2, '<meta name="author" content="Matt Clayton">\n');
  fs.appendFileSync(outputFile2, '<meta name="viewport" content="width=device-width, initial-scale=1">\n');
  fs.appendFileSync(outputFile2, '<style>\n');
  fs.appendFileSync(outputFile2, ':root {\n');
  fs.appendFileSync(outputFile2, '--bg-stone: #111416;         /* Deep, cold obsidian stone */\n');
  fs.appendFileSync(outputFile2, '--pillar-grey: #1c2024;      /* Monolithic granite pillars */\n');
  fs.appendFileSync(outputFile2, '--iron-ore: #3a4146;         /* Burnished iron trims */\n');
  fs.appendFileSync(outputFile2, '--braavos-gold: #c5a059;     /* Dim, cold gold accents */\n');
  fs.appendFileSync(outputFile2, '--text-primary: #e2e8f0;     /* Crisp parchment or silver text */\n');
  fs.appendFileSync(outputFile2, '--text-muted: #707e8b;       /* Shadowed engraving text */\n');
  fs.appendFileSync(outputFile2, '--red: #a44a4a;              /* Rödfärg */\n');
  fs.appendFileSync(outputFile2, '--border-glow: rgba(197, 160, 89, 0.15);\n');
  fs.appendFileSync(outputFile2, '}\n');
  fs.appendFileSync(outputFile2, '* {\n');
  fs.appendFileSync(outputFile2, 'box-sizing: border-box;\n');
  fs.appendFileSync(outputFile2, 'margin: 0;\n');
  fs.appendFileSync(outputFile2, 'padding: 0;\n');
  fs.appendFileSync(outputFile2, '}\n');
  fs.appendFileSync(outputFile2, 'body {\n');
  fs.appendFileSync(outputFile2, 'background-color: var(--bg-stone);\n');
  fs.appendFileSync(outputFile2, 'color: var(--text-primary);\n');
  fs.appendFileSync(outputFile2, 'font-family: "Cinzel", serif;\n');
  fs.appendFileSync(outputFile2, 'letter-spacing: 0.08em;\n');
  fs.appendFileSync(outputFile2, 'line-height: 1.6;\n');
  fs.appendFileSync(outputFile2, 'min-height: 100vh;\n');
  fs.appendFileSync(outputFile2, 'display: flex;\n');
  fs.appendFileSync(outputFile2, 'flex-direction: column;\n');
  fs.appendFileSync(outputFile2, 'align-items: center;\n');
  fs.appendFileSync(outputFile2, 'justify-content: center;\n');
  fs.appendFileSync(outputFile2, 'padding: 40px 20px;\n');
  fs.appendFileSync(outputFile2, 'overflow-x: hidden;\n');
  fs.appendFileSync(outputFile2, 'background-image:\n');
  fs.appendFileSync(outputFile2, 'radial-gradient(circle at 50% 30%, rgba(28, 32, 36, 0.6) 0%, transparent 70%),\n');
  fs.appendFileSync(outputFile2, 'linear-gradient(to bottom, #0f1113, #15191c);\n');
  fs.appendFileSync(outputFile2, '}\n');
  fs.appendFileSync(outputFile2, '/* The Vault Frame container representing massive architecture */\n');
  fs.appendFileSync(outputFile2, '.vault-container {\n');
  fs.appendFileSync(outputFile2, 'width: 100%;\n');
  fs.appendFileSync(outputFile2, 'max-width: 900px;\n');
  fs.appendFileSync(outputFile2, 'background-color: var(--pillar-grey);\n');
  fs.appendFileSync(outputFile2, 'border: 2px solid var(--iron-ore);\n');
  fs.appendFileSync(outputFile2, 'border-top: 6px solid var(--braavos-gold);\n');
  fs.appendFileSync(outputFile2, 'box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7);\n');
  fs.appendFileSync(outputFile2, 'position: relative;\n');
  fs.appendFileSync(outputFile2, 'padding: 50px;\n');
  fs.appendFileSync(outputFile2, '}\n');
  fs.appendFileSync(outputFile2, '/* Architectural lines mirroring the strict geometry of the bank */\n');
  fs.appendFileSync(outputFile2, '.vault-container::before {\n');
  fs.appendFileSync(outputFile2, 'content: "";\n');
  fs.appendFileSync(outputFile2, 'position: absolute;\n');
  fs.appendFileSync(outputFile2, 'top: 10px; left: 10px; right: 10px; bottom: 10px;\n');
  fs.appendFileSync(outputFile2, 'border: 1px solid rgba(112, 126, 139, 0.15);\n');
  fs.appendFileSync(outputFile2, 'pointer-events: none;\n');
  fs.appendFileSync(outputFile2, '}\n');
  fs.appendFileSync(outputFile2, 'header {\n');
  fs.appendFileSync(outputFile2, 'text-align: center;\n');
  fs.appendFileSync(outputFile2, 'margin-bottom: 50px;\n');
  fs.appendFileSync(outputFile2, 'position: relative;\n');
  fs.appendFileSync(outputFile2, '}\n');
  fs.appendFileSync(outputFile2, '/* The Sigil: Crossed Triangles / Hourglass */\n');
  fs.appendFileSync(outputFile2, '.sigil {\n');
  fs.appendFileSync(outputFile2, 'width: 60px;\n');
  fs.appendFileSync(outputFile2, 'height: 60px;\n');
  fs.appendFileSync(outputFile2, 'margin: 0 auto 20px;\n');
  fs.appendFileSync(outputFile2, 'position: relative;\n');
  fs.appendFileSync(outputFile2, 'opacity: 0.85;\n');
  fs.appendFileSync(outputFile2, '}\n');
  fs.appendFileSync(outputFile2, '.sigil::before, .sigil::after {\n');
  fs.appendFileSync(outputFile2, 'content: "";\n');
  fs.appendFileSync(outputFile2, 'position: absolute;\n');
  fs.appendFileSync(outputFile2, 'left: 50%;\n');
  fs.appendFileSync(outputFile2, 'transform: translateX(-50%);\n');
  fs.appendFileSync(outputFile2, 'border-left: 25px solid transparent;\n');
  fs.appendFileSync(outputFile2, 'border-right: 25px solid transparent;\n');
  fs.appendFileSync(outputFile2, '}\n');
  fs.appendFileSync(outputFile2, '.sigil::before {\n');
  fs.appendFileSync(outputFile2, 'top: 0;\n');
  fs.appendFileSync(outputFile2, 'border-top: 30px solid var(--braavos-gold);\n');
  fs.appendFileSync(outputFile2, '}\n');
  fs.appendFileSync(outputFile2, '.sigil::after {\n');
  fs.appendFileSync(outputFile2, 'bottom: 0;\n');
  fs.appendFileSync(outputFile2, 'border-bottom: 30px solid var(--braavos-gold);\n');
  fs.appendFileSync(outputFile2, '}\n');
  fs.appendFileSync(outputFile2, 'h1 {\n');
  fs.appendFileSync(outputFile2, 'font-size: 2rem;\n');
  fs.appendFileSync(outputFile2, 'font-weight: 600;\n');
  fs.appendFileSync(outputFile2, 'color: var(--text-primary);\n');
  fs.appendFileSync(outputFile2, 'text-transform: uppercase;\n');
  fs.appendFileSync(outputFile2, 'text-shadow: 0 4px 10px rgba(0,0,0,0.5);\n');
  fs.appendFileSync(outputFile2, 'margin-bottom: 5px;\n');
  fs.appendFileSync(outputFile2, '}\n');
  fs.appendFileSync(outputFile2, '.motto {\n');
  fs.appendFileSync(outputFile2, 'font-size: 0.75rem;\n');
  fs.appendFileSync(outputFile2, 'color: var(--braavos-gold);\n');
  fs.appendFileSync(outputFile2, 'text-transform: uppercase;\n');
  fs.appendFileSync(outputFile2, 'letter-spacing: 0.3em;\n');
  fs.appendFileSync(outputFile2, 'margin-top: 10px;\n');
  fs.appendFileSync(outputFile2, '}\n');
  fs.appendFileSync(outputFile2, '/* Ledger Table representing calculating precision */\n');
  fs.appendFileSync(outputFile2, '.ledger-table {\n');
  fs.appendFileSync(outputFile2, 'width: 100%;\n');
  fs.appendFileSync(outputFile2, 'border-collapse: collapse;\n');
  fs.appendFileSync(outputFile2, 'margin-bottom: 40px;\n');
  fs.appendFileSync(outputFile2, 'font-family: "Cinzel", serif;\n');
  fs.appendFileSync(outputFile2, '}\n');
  fs.appendFileSync(outputFile2, '.ledger-table th {\n');
  fs.appendFileSync(outputFile2, 'text-transform: uppercase;\n');
  fs.appendFileSync(outputFile2, 'font-size: 0.8rem;\n');
  fs.appendFileSync(outputFile2, 'color: var(--text-muted);\n');
  fs.appendFileSync(outputFile2, 'text-align: left;\n');
  fs.appendFileSync(outputFile2, 'padding: 15px 15px;\n');
  fs.appendFileSync(outputFile2, 'border-bottom: 2px solid var(--iron-ore);\n');
  fs.appendFileSync(outputFile2, 'letter-spacing: 0.15em;\n');
  fs.appendFileSync(outputFile2, '}\n');
  fs.appendFileSync(outputFile2, '.ledger-table td {\n');
  fs.appendFileSync(outputFile2, 'padding: 18px 20px;\n');
  fs.appendFileSync(outputFile2, 'border-bottom: 1px solid rgba(58, 65, 70, 0.4);\n');
  fs.appendFileSync(outputFile2, 'font-size: 0.95rem;\n');
  fs.appendFileSync(outputFile2, '}\n');
  fs.appendFileSync(outputFile2, '.ledger-table tr:hover td {\n');
  fs.appendFileSync(outputFile2, 'background-color: rgba(255, 255, 255, 0.02);\n');
  fs.appendFileSync(outputFile2, 'color: #fff;\n');
  fs.appendFileSync(outputFile2, '}\n');
  fs.appendFileSync(outputFile2, '/* Numerical values use a cold, rigid monospace font */\n');
  fs.appendFileSync(outputFile2, '.numeric {\n');
  fs.appendFileSync(outputFile2, 'font-family: "Share Tech Mono", monospace;\n');
  fs.appendFileSync(outputFile2, 'color: var(--text-primary);\n');
  fs.appendFileSync(outputFile2, 'letter-spacing: 0.05em;\n');
  fs.appendFileSync(outputFile2, '}\n');
  fs.appendFileSync(outputFile2, '.amount-control {\n');
  fs.appendFileSync(outputFile2, 'display: flex;\n');
  fs.appendFileSync(outputFile2, 'align-items: center;\n');
  fs.appendFileSync(outputFile2, 'justify-content: center;\n');
  fs.appendFileSync(outputFile2, 'gap: 12px;\n');
  fs.appendFileSync(outputFile2, 'margin: 0 0 24px;\n');
  fs.appendFileSync(outputFile2, 'color: var(--text-primary);\n');
  fs.appendFileSync(outputFile2, '}\n');
  fs.appendFileSync(outputFile2, '.amount-control input {\n');
  fs.appendFileSync(outputFile2, 'width: 160px;\n');
  fs.appendFileSync(outputFile2, 'padding: 8px 10px;\n');
  fs.appendFileSync(outputFile2, 'border: 1px solid var(--iron-ore);\n');
  fs.appendFileSync(outputFile2, 'background: var(--bg-stone);\n');
  fs.appendFileSync(outputFile2, 'color: var(--text-primary);\n');
  fs.appendFileSync(outputFile2, 'font: inherit;\n');
  fs.appendFileSync(outputFile2, 'letter-spacing: 0;\n');
  fs.appendFileSync(outputFile2, '}\n');
  fs.appendFileSync(outputFile2, '.status-debt {\n');
  fs.appendFileSync(outputFile2, 'color: #a44a4a;\n');
  fs.appendFileSync(outputFile2, 'font-size: 0.8rem;\n');
  fs.appendFileSync(outputFile2, 'text-transform: uppercase;\n');
  fs.appendFileSync(outputFile2, '}\n');
  fs.appendFileSync(outputFile2, '.status-paid {\n');
  fs.appendFileSync(outputFile2, 'color: var(--braavos-gold);\n');
  fs.appendFileSync(outputFile2, 'font-size: 0.8rem;\n');
  fs.appendFileSync(outputFile2, 'text-transform: uppercase;\n');
  fs.appendFileSync(outputFile2, '}\n');
  fs.appendFileSync(outputFile2, 'footer {\n');
  fs.appendFileSync(outputFile2, 'margin-top: 40px;\n');
  fs.appendFileSync(outputFile2, 'text-align: center;\n');
  fs.appendFileSync(outputFile2, 'font-size: 0.85rem;\n');
  fs.appendFileSync(outputFile2, 'color: var(--text-muted);\n');
  fs.appendFileSync(outputFile2, 'text-transform: uppercase;\n');
  fs.appendFileSync(outputFile2, 'letter-spacing: 0.2em;\n');
  fs.appendFileSync(outputFile2, '}\n');
  fs.appendFileSync(outputFile2, 'a {\n');
  fs.appendFileSync(outputFile2, 'text-decoration: none;\n');
  fs.appendFileSync(outputFile2, 'color: #e2e8f0;\n');
  fs.appendFileSync(outputFile2, '}\n');
  fs.appendFileSync(outputFile2, 'a:hover {\n');
  fs.appendFileSync(outputFile2, 'color: #c5a059;\n');
  fs.appendFileSync(outputFile2, '}\n');
  fs.appendFileSync(outputFile2, '</style>\n');
  fs.appendFileSync(outputFile2, '</head>\n');
  fs.appendFileSync(outputFile2, '<body>\n');
  fs.appendFileSync(outputFile2, '<div class="vault-container">\n');
  fs.appendFileSync(outputFile2, '<header>\n');
  fs.appendFileSync(outputFile2, '<div class="sigil"></div>\n');
  fs.appendFileSync(outputFile2, `<h1>Sparguiden ${fullDate}</h1>\n`);
  fs.appendFileSync(outputFile2, '<div class="motto">Bästa 3 månaders fasträntekontot just nu. Listan tas fram 2 gånger per dag, morgon och kväll, måndag - fredag. (Funkar oftast). Se det som en kvartalsutdelande aktie.</div>\n');
  fs.appendFileSync(outputFile2, '</header>\n');
  fs.appendFileSync(outputFile2, '<div class="amount-control"><label for="savings-amount">Beräkna utdelning på</label><input id="savings-amount" type="number" min="1" step="1" value="100000"><span>kr</span></div>\n');
  fs.appendFileSync(outputFile2, '<main>\n');
  fs.appendFileSync(outputFile2, '<table class="ledger-table">\n');
  fs.appendFileSync(outputFile2, '<thead>\n');
  fs.appendFileSync(outputFile2, '<tr>\n');
  fs.appendFileSync(outputFile2, '<th>Bank -ish &#127974;<br>Fasträntekonto 3 månader</th>\n');
  fs.appendFileSync(outputFile2, '<th>Ränta %</th>\n');
  fs.appendFileSync(outputFile2, '<th>Kvartal (netto) kr</th>\n');
  fs.appendFileSync(outputFile2, '<th>Dag (netto) kr</th>\n');
  fs.appendFileSync(outputFile2, '</tr>\n');
  fs.appendFileSync(outputFile2, '</thead>\n');
  fs.appendFileSync(outputFile2, '<tbody>\n');

  let counter = 0;
  let i = 0;
  let position: string = '';
  do {
    let color = 'black';
    if (counter == 3)
      {
        if(bankarr[i].ranta == bankarr[i-1].ranta)
          {
            position = bronsMedalj;
            color = 'green';
          }
          else
          {
            counter = 4;
            position = '';
          }
      }
      if (counter == 2)
        {
          if(bankarr[i].ranta == bankarr[i-1].ranta)
            {
              position = silverdMedalj;
              color = 'green';
            }
            else
            {
              counter = 3;
              position = bronsMedalj;
              color = 'green';
            }
        }
      if (counter == 1)
        {
          if(bankarr[i].ranta == bankarr[i-1].ranta)
            {
              position = guldMedalj;
              color = 'green';
            }
            else
            {
              counter = 2;
              position = silverdMedalj;
              color = 'green';
            }
        }
        if (i == 0){
          counter = 1;
          position = guldMedalj;
          color = 'green';
        }
    //let color = 'green';
    const banken: string = bankarr[i].bank;
    const rantan: number = bankarr[i].ranta;
    const change: string = bankarr[i].change;
    // if (rantan < 3.00){
    //   color = 'black';
    // }
    if (rantan < 2.00){
      color = 'red';
      position = badInterest; // Dålig ränta
    }
        if (rantan < 1.80){
      color = 'red';
      position = illaInterest; // Riktigt illa ränta
    }
    let bankStr = `    <td style="color:${color}"> <sup>${i+1})</sup> ${banken} ${position} </td>\n`;
    let bankStr2 = `    <td> <sup>${i+1})</sup> ${banken} </td>\n`;
    let rantaStr = `    <td style="color:${color}"> ${rantan} ${change} </td>\n`;
    let rantaStr2 = `    <td class="numeric"> ${rantan} ${change} </td>\n`;
    let kvartal = (rantan * 0.01) * exempelBelopp / 4;
    let kvartal1 = (Math.round(kvartal * 100) / 100).toFixed(2);
    let nettoKvartal = kvartal * 0.7;
    let nettoKvartal1 = (Math.round(nettoKvartal * 100) / 100).toFixed(2);
    let kvartalStr = `    <td style="color:${color}"> ${kvartal1} (${nettoKvartal1}) </td>\n`;
    let kvartalStr2 = `    <td class="numeric"> ${kvartal1} (${nettoKvartal1}) </td>\n`;
    //let nettoKvartal = kvartal * 0.7;
    //let nettoKvartal1 = (Math.round(nettoKvartal * 100) / 100).toFixed(2);
    //let nettoKvartalStr = `    <td style="color:${color}"> ${nettoKvartal1} </td>\n`;
    let dag = (kvartal / 90);
    let dag1 = (Math.round(dag * 100) / 100).toFixed(2);
    let nettoDag = nettoKvartal / 90;
    let nettoDag1 = (Math.round(nettoDag * 100) / 100).toFixed(2);
    let dagStr = `    <td style="color:${color}"> ${dag1} (${nettoDag1}) </td>\n`;
    let dagStr2 = `    <td class="numeric"> ${dag1} (${nettoDag1}) </td>\n`;

    fs.appendFileSync(outputFile, '<tr>\n');
    fs.appendFileSync(outputFile, bankStr);
    fs.appendFileSync(outputFile, rantaStr);
    fs.appendFileSync(outputFile, kvartalStr);
    fs.appendFileSync(outputFile, dagStr);
    fs.appendFileSync(outputFile, '</tr>\n');

    fs.appendFileSync(outputFile2, '<tr>\n');
    fs.appendFileSync(outputFile2, bankStr2);
    fs.appendFileSync(outputFile2, rantaStr2);
    fs.appendFileSync(outputFile2, kvartalStr2);
    fs.appendFileSync(outputFile2, dagStr2);
    fs.appendFileSync(outputFile2, '</tr>\n');

    i++
    position = '';
  } while (i < antalBanker);

  fs.appendFileSync(outputFile, '</table>\n');
  fs.appendFileSync(outputFile, '</div>\n');
  fs.appendFileSync(outputFile, '<br>Powered by MATS - <b>M</b>assive <b>A</b>ut&#128521;mation <b>T</b>esting <b>S</b>ervice &#127917; <a href="https://mattclayton3.github.io/Sparguiden/" target="_blank">GitHub</a> &#127917; <a href="https://mgc2.webnode.se/sparguiden/" target="_blank">Webnode</a>\n');
  fs.appendFileSync(outputFile, `<br>${varjeManad} = Räntan betalas ut varje månad.\n`);
  fs.appendFileSync(outputFile, `<br>${trettioEn} = Utbetalning 31 dagar från begäran.\n`);
  fs.appendFileSync(outputFile, `<br>${sparKonto} = Vanligt sparkonto.\n`);
  fs.appendFileSync(outputFile, `<br>${hardKodad} = OBS! Hårdkodad ränta. Dubbelkolla räntan.\n`);
  fs.appendFileSync(outputFile, `<br>${autoForlang} = Automatisk förlängning möjlig.\n`);
  fs.appendFileSync(outputFile, `<br>${bonus} = Bonus vid förlängning.\n`);
  fs.appendFileSync(outputFile, `<br>${rantaUpp} ${rantaNer} = Förändring sedan förra kontrollen. Tidigare värde inom ().\n`);
  fs.appendFileSync(outputFile, '</body>\n');
  fs.appendFileSync(outputFile, '</html>\n');
  /* index.html klar */

  fs.appendFileSync(outputFile2, '</tbody>\n');
  fs.appendFileSync(outputFile2, '</table>\n');
  fs.appendFileSync(outputFile2, '</main>\n');
  fs.appendFileSync(outputFile2, '</div>\n');
  fs.appendFileSync(outputFile2, '<footer>\n');
  fs.appendFileSync(outputFile2, 'Powered by MATS - <b>M</b>assive <b>A</b>ut&#128521;mation <b>T</b>esting <b>S</b>ervice &#127917; <a href="https://mattclayton3.github.io/Sparguiden/" target="_blank">Hem</a>\n');
  fs.appendFileSync(outputFile2, '</footer>\n');
  fs.appendFileSync(outputFile2, `<script>
const amountInput = document.querySelector('#savings-amount');
const amountFormatter = new Intl.NumberFormat('sv-SE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function updatePayouts() {
  const amount = Number(amountInput.value);
  if (!Number.isFinite(amount) || amount <= 0) return;

  document.querySelectorAll('.ledger-table tbody tr').forEach((row) => {
    const cells = row.querySelectorAll('td');
    const rate = Number.parseFloat(cells[1].textContent.trim());
    const quarterlyGross = rate * amount / 400;
    const quarterlyNet = quarterlyGross * 0.7;
    const dailyGross = quarterlyGross / 90;
    const dailyNet = quarterlyNet / 90;

    cells[2].textContent = amountFormatter.format(quarterlyGross) + ' (' + amountFormatter.format(quarterlyNet) + ')';
    cells[3].textContent = amountFormatter.format(dailyGross) + ' (' + amountFormatter.format(dailyNet) + ')';
  });
}

amountInput.addEventListener('input', updatePayouts);
</script>
`);
  fs.appendFileSync(outputFile2, '</body>\n');
  fs.appendFileSync(outputFile2, '</html>\n');
  /* index.html klar */  

  /* Historik fel förändring sedan förra kontrollen. */
  let historikFile = 'historik.txt';
  fs.writeFileSync(historikFile, 'Sparguiden ' + fullDate + '\n');
  fs.appendFileSync(historikFile, 'Lea Bank: ' + learanta + '\n');
  fs.appendFileSync(historikFile, 'Moank: ' + moankranta + '\n');
  fs.appendFileSync(historikFile, 'Bluestep Bank: ' + blueranta + '\n');
  fs.appendFileSync(historikFile, 'EP Bank: ' + epranta + '\n');
  fs.appendFileSync(historikFile, 'Resurs Bank: ' + resursranta + '\n');
  fs.appendFileSync(historikFile, 'Nordiska: ' + nordiskaranta + '\n');
  fs.appendFileSync(historikFile, 'Nordiska2: ' + nordiska2ranta + '\n');
  fs.appendFileSync(historikFile, 'MedMera Bank: ' + medranta + '\n');
  fs.appendFileSync(historikFile, 'SBAB: ' + sbabranta + '\n');
  fs.appendFileSync(historikFile, 'Skandia Bank: ' + Skandiaranta + '\n');
  fs.appendFileSync(historikFile, 'Swedbank: ' + swedbankranta + '\n');
  fs.appendFileSync(historikFile, 'Handelsbanken: ' + shbranta + '\n');
  fs.appendFileSync(historikFile, 'Nordea: ' + nordearanta + '\n');
  fs.appendFileSync(historikFile, 'SEB: ' + sebranta + '\n');
  fs.appendFileSync(historikFile, 'Länsförsäkringar Bank: ' + lansfranta + '\n');
  fs.appendFileSync(historikFile, 'Collector: ' + collectorranta + '\n');
  fs.appendFileSync(historikFile, 'Marginalen Bank: ' + marginalranta + '\n');
  fs.appendFileSync(historikFile, 'Qliro: ' + qlirokranta + '\n');
  fs.appendFileSync(historikFile, 'Coeli: ' + coelikranta + '\n');
  fs.appendFileSync(historikFile, 'Svea Bank: ' + svearanta + '\n');
  fs.appendFileSync(historikFile, 'Qred Bank: ' + qredranta + '\n');
  fs.appendFileSync(historikFile, 'Nstart: ' + nstartranta + '\n');
  fs.appendFileSync(historikFile, 'Sparbanken Syd: ' + sparsydranta + '\n');
  fs.appendFileSync(historikFile, 'Borgo: ' + borgoranta + '\n');
  //fs.appendFileSync(historikFile, 'Brocc: ' + broccranta + '\n');
  fs.appendFileSync(historikFile, 'JAK: ' + jakranta + '\n');
  fs.appendFileSync(historikFile, 'Aros Kapital: ' + arosranta + '\n');
  fs.appendFileSync(historikFile, 'Serafim Finans: ' + serafimranta + '\n');
  fs.appendFileSync(historikFile, 'Froda: ' + frodaranta + '\n');
  fs.appendFileSync(historikFile, 'Northmill Bank: ' + northranta + '\n');
  //fs.appendFileSync(historikFile, 'Multitude Bank: ' + multiranta + '\n');
  fs.appendFileSync(historikFile, 'Klarna: ' + klarnaranta + '\n');
  fs.appendFileSync(historikFile, 'HoistSpar: ' + hoistranta + '\n');
  fs.appendFileSync(historikFile, 'Danske Bank: ' + danskranta + '\n');
  fs.appendFileSync(historikFile, 'Fedelta: ' + fedeltaranta + '\n');
  fs.appendFileSync(historikFile, 'Arktika Spar: ' + arktikaranta + '\n');
  fs.appendFileSync(historikFile, 'Arktika Spar + Bonus: ' + vidarktikaranta + '\n');
  fs.appendFileSync(historikFile, 'Brixo: ' + brixoranta + '\n');
  fs.appendFileSync(historikFile, 'Ekobanken: ' + ekoranta + '\n');
  fs.appendFileSync(historikFile, 'Landshypotek: ' + landsranta + '\n');
  fs.appendFileSync(historikFile, 'Myntro: ' + myntroranta + '\n');
  fs.appendFileSync(historikFile, 'PRA Spar: ' + prasparranta + '\n');
  fs.appendFileSync(historikFile, 'SevenDay Bank: ' + sevendayranta + '\n');
  fs.appendFileSync(historikFile, 'Sparbanken Spira: ' + sparspiraranta + '\n');
  fs.appendFileSync(historikFile, 'Ålandsbanken: ' + alandranta + '\n');
  fs.appendFileSync(historikFile, 'Zaver: ' + zaverranta + '\n');
  fs.appendFileSync(historikFile, 'Volvofinans: ' + volvoranta + '\n');

  
  // const execute = utils.promisify(exec);
  // console.log(await execute(outputFile));
});

});
