'use strict';
(() => {
  // Review only public snapshots. Never use a branch name as the identity of a review.
  const repo = 'https://github.com/koroni-3d/koroni-3d.github.io';
  const base = '8902ad830b30e236592ff5fda92afda15843814e';
  const audit = 'ab33525254b61640694355c2e2ec567570630491';
  const church = 'f36f345206482dc9e8de2e43b004ddd860318973';
  const geo = 'fd2d99ce947c620aacf5708e05b2dd4e0cffec09';
  const atlas = (file, sha = audit) => repo + '/blob/' + sha + '/docs/atlas-09/' + file;
  const lang = new URLSearchParams(location.search).get('lang') === 'de' ? 'de' : 'el';
  const t = (el, de) => lang === 'de' ? de : el;
  const $ = id => document.getElementById(id);
  const title = t('Εκδόσεις', 'Versionen');
  const start = '../?lang=' + lang + '&safe=1';
  const walk = place => start + '&place=' + place;
  const report = t('Έκθεση ελέγχου', 'Prüfbericht');
  const source = t('Πηγές', 'Quellen');
  const zoom = t('Πλήρες μέγεθος', 'Volle Größe');
  const stand = t('Προβολή 08', 'Rundgang 08');
  const compare = t('Σύγκριση', 'Vergleich');
  const button08 = t('Περιήγηση 08', 'Rundgang 08 öffnen');
  const maps = t('Χάρτης', 'Karte');
  const shots = '../docs/vergleich-08/';
  const inventory = [
    {
      key:'K09-003', sha:audit, issue:6, label:t('Εσωτερικό ναού','Kirche innen'),
      name:'Άγιος Δημήτριος', kind:t('Έλεγχος εικόνων', 'Bildprüfung'),
      text:t('Στην έκδοση ιστού φαίνονται καρέκλες, καρό δάπεδο και ξύλινη σκάλα. Στο χωριστό αρχείο 360° φαίνονται πάγκοι και κόκκινο χαλί.',
             'Im Web siehst du Einzelstühle, einen Schachbrettboden und eine Holztreppe. Die separate 360°-Datei zeigt Holzbänke und einen roten Läufer.'),
      limit:t('Και οι δύο εικόνες είναι αποδόσεις της 08. Η πραγματική διάταξη χρειάζεται επιβεβαίωση.',
              'Beides sind 3D-Bilder der 08. Welche Einrichtung vor Ort stimmt, ist offen.'),
      pictures:[
        [t('Ιστός 08','Web 08'),'../assets/panorama/dimin.webp',t('Καρέκλες και καρό δάπεδο','Stühle und Schachbrettboden')],
        [t('Αρχείο 360°','360°-Datei'),'media/dimin-360.webp',t('Ξύλινοι πάγκοι και κόκκινο χαλί','Holzbänke und roter Läufer')]
      ],
      panorama:true,
      links:[[t('Μέσα στον ναό','In die Kirche'),walk('dimin')],[t('Ιστός 360°','Web 360°'),'../?lang='+lang+'&pano=dimin'],
        [t('Αρχείο 360° · 28 MB','360°-Datei · 28 MB'),'../Koroni-360.html?lang='+lang+'&pano=dimin'],
        [report,atlas('K09-003/Kontrolle.md')]]
    },
    {
      key:'K09-002', sha:church, issue:5, label:t('Κάτοψη ναού','Grundriss'),
      name:'Άγιος Δημήτριος', kind:'B-000001 · H05',
      text:t('Τα δύο περιγράμματα διαφέρουν. Και από τα δύο λείπουν η αψίδα και οι σκάλες. Το ένα ξεπερνά τον άξονα της οδού Περικλή Ράλλη.',
             'Die Umrisse weichen voneinander ab. Bei beiden fehlen Apsis und Treppen. Einer reicht über die Straßenmitte der Περικλή Ράλλη hinaus.'),
      limit:t('Δεν έχει επιβεβαιωθεί καμία από τις οκτώ ακμές. Το κτίριο δεν έχει εγκριθεί για την 09.',
              'Keine der acht Kanten ist als Wand- oder Dachkante belegt. Für 09 bleibt das Gebäude gesperrt.'),
      pictures:[[t('Οκτώ ακμές','Acht Kanten'),'media/Vergleich.png',t('Δύο υποψήφια περιγράμματα και ο άξονας της οδού','Zwei mögliche Grundrisse und die Straßenachse')]],
      links:[[t('Είσοδος 08','Eingang 08'),walk('dimdoor')],[t('Πλατεία 08','Platz 08'),walk('plateia')],
        [report,atlas('K09-002/README.md',church)],[source,atlas('K09-002/Quellen.md',church)]]
    },
    {
      key:'K09-001', sha:geo, issue:3, label:t('Χάρτης Κορώνης','Ortsplan'),
      name:t('Κορώνη Μεσσηνίας','Koroni in Messenien'), kind:t('Συντεταγμένες','Koordinaten'),
      text:t('Η μετατροπή συντεταγμένων ελέγχθηκε σε 3.252 σημεία. Ο άτλαντας δείχνει 1.079 περιγράμματα από δύο πηγές. Κάποια επικαλύπτονται.',
             'Die Umrechnung der Koordinaten wurde an 3.252 Punkten geprüft. Der Atlas zeigt 1.079 Umrisse aus zwei Quellen. Einige überschneiden sich.'),
      limit:t('Τα περιγράμματα δεν αντιστοιχούν σε ισάριθμα κτίρια. Λείπουν ανεξάρτητες μετρήσεις θέσης και ύψους.',
              'Die Zahl der Gebäude ist noch offen. Unabhängige Messungen von Lage und Höhe fehlen.'),
      pictures:[[maps,'media/Raster.png',t('Κάνναβος με περιγράμματα κτιρίων','Raster mit Gebäudeumrissen')],
        [t('Ναοί','Kirchen'),'media/Kirchen.png',t('Χάρτης αναφοράς ναών','Übersichtskarte der Kirchen')]],
      links:[[report,atlas('K09-001.md',geo)],[t('Άτλαντας · 92 σελίδες','Atlas · 92 Seiten'),atlas('Koroni-Atlas.pdf')],[source,atlas('daten/README.md')]]
    }
  ];
  const shops = [
    ['kollitiria','Τα Κολλητήρια',t('Ψητοπωλείο','Grillrestaurant'),
      t('Η φωτογραφία της 26.06.2025 δείχνει τη σούβλα και τους διακόπτες δεξιά. Στην 08 φαίνονται πια τα πλακάκια πίσω από την ψησταριά.',
        'Das Foto vom 26.06.2025 zeigt den Spieß und die Regler rechts. In der 08 verdeckt die Nachbarwand die Fliesen hinter dem Grill nicht mehr.'),
      t('Οι διαστάσεις και η παλιότερη κουζίνα είναι εκτιμήσεις.','Die Maße und die frühere Kücheneinrichtung sind geschätzt.')],
    ['rachel','Η Ραχήλ',t('Αρτοποιείο','Bäckerei'),
      t('Στις φωτογραφίες διακρίνονται η εσοχή με πλακάκια, το χαμηλό τόξο του φούρνου και οι λαβές στα καπάκια.',
        'Auf den Fotos erkennt man die geflieste Nische, den flachen Ofenbogen und die Knäufe auf den Hauben.'),
      t('Το βάθος, οι σωλήνες και τα χωρίσματα του πάγκου είναι εκτιμήσεις. Η ημερομηνία λήψης είναι άγνωστη.',
        'Tiefe, Rohre und Thekenfächer sind angenähert. Das Aufnahmedatum ist offen.')],
    ['periptero',t('Περίπτερο στη σκάλα','Kiosk an der Treppe'),t('Γωνιακό κατάστημα','Eckladen'),
      t('Η εικόνα της 02.07.2020 δείχνει ράφια, νερά και πάγκο. Στην 08 άλλαξε μόνο ο φωτισμός.',
        'Die Bildtafel vom 02.07.2020 zeigt Regale, Wasserflaschen und eine Theke. In der 08 wurde hier nur das Licht angepasst.'),
      t('Η σύνδεση του εσωτερικού με αυτό το κτίριο δεν έχει τεκμηριωθεί.',
        'Die Zuordnung dieses Innenraums zum Eckhaus ist ungesichert.')],
    ['athinaikonin','Το Αθηναϊκόν',t('Ζαχαροπλαστείο','Konditorei'),
      t('Στη λήψη της 01.10.2015 φαίνεται το πλέγμα πίσω από την καμπύλη βιτρίνα. Στην 08 η κάμερα είναι λίγο πιο κοντά στην είσοδο.',
        'Am 01.10.2015 war das Gitter hinter der gebogenen Vitrine zu sehen. In der 08 steht die Kamera etwas näher am Eingang und leicht seitlich versetzt.'),
      t('Το βάθος της βιτρίνας είναι εκτίμηση.','Die Tiefe der Vitrine ist geschätzt.')],
    ['savvasin','Σάββας',t('Αρτοζαχαροπλαστείο','Bäckerei und Konditorei'),
      t('Η δημοσίευση της 02.07.2020 δείχνει την εσοχή της πρόσοψης και την ψηλή βιτρίνα δεξιά. Στην 08 άλλαξε κυρίως ο φωτισμός της.',
        'Die Veröffentlichung vom 02.07.2020 zeigt die zurückgesetzte Front und die hohe Vitrine rechts. In der 08 hat sich vor allem das Licht der Auslage geändert.'),
      t('Το βάθος του χώρου πίσω από τη βιτρίνα παραμένει άγνωστο.','Die Tiefe des hinteren Raums bleibt offen.')],
    ['plw3',t('Η κάτω αγορά','Marktgasse'),t('Προς τα δυτικά','Blick nach Westen'),
      t('Στη λήψη της 04.11.2024 φαίνονται αριστερά ψυγεία, καπέλα, μαγνήτες και καρτ ποστάλ. Η επιγραφή ΕΘΝΙΚΗ είναι πιο πίσω, δίπλα στο ψητοπωλείο.',
        'Am 04.11.2024 standen links Kühlgeräte, Kappen, Magnete und Postkarten. Das Schild ΕΘΝΙΚΗ hängt weiter hinten am Nachbarhaus des Grills.'),
      t('Οι αποστάσεις είναι εκτιμήσεις.','Die Abstände sind geschätzt.')]
  ].map(([key,name,kind,text,limit]) => ({
    key, label:name, sha:base, name, kind, text, limit,
    pictures:[['07',shots+key+'-07.webp',name+' · WebGL 07'],['08',shots+key+'-08.webp',name+' · WebGL 08'],
      ['Blender','../assets/views/'+key+'.webp',name+' · Blender Cycles 08']],
    links:[[stand,walk(key)],[t('Φωτογραφίες και Blender','Fotos und Blender'),start+'#image='+key],
      [source,repo+'/blob/'+base+'/docs/Marktgasse.md']]
  }));

  function elem(tag, text, cls) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  }
  function link(label, url) {
    const a = elem('a',label);
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    return a;
  }
  function selectLink(a,active) {
    if (active) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  }
  function photo(pic) {
    const img = elem('img');
    img.src = pic[1];
    img.alt = pic[2];
    img.draggable = false;
    img.addEventListener('error', () => {
      if (!img.isConnected) return;
      $('visual').replaceChildren(elem('p',t('Η εικόνα δεν φορτώθηκε. Δοκίμασε ξανά.','Das Bild konnte nicht geladen werden. Bitte erneut laden.'),'problem'));
    });
    return img;
  }
  // Stable fragments also let a reviewer reopen exactly the same image in either language.
  function gallery(item, requested) {
    const host = $('visual');
    const pictures = item.pictures;
    const pair = item.panorama || item.sha === base;
    const frame = elem('div',null,'frame'+(pair ? '' : ' plan')+(item.panorama?' pano':''));
    const controls = elem('div',null,'switches');
    controls.setAttribute('role','group');
    controls.setAttribute('aria-label',t('Επιλογή εικόνας','Bild auswählen'));
    const caption = elem('div',null,'caption');
    const hint = elem('span');
    const open = link(zoom,pictures[0][1]);
    caption.append(hint,open);
    const names = item.panorama ? ['web','360'] : pair ? ['07','08','blender'] : ['map','churches'];
    const modes = pictures.map((pic,i)=>[i,pic[0]]);
    if (pair) modes.unshift([-1,compare]);
    const options = modes.map(([index,label])=>{
      const btn = elem('button',label);
      btn.type = 'button';
      btn.addEventListener('click',()=>show(index,true));
      return btn;
    });
    function show(i, userAction = false) {
      const suffix = i===modes[0][0] ? '' : '/'+names[i];
      fragment = '#'+item.key+suffix;
      view = i===-1 ? pictures.slice(0,2).map(p=>p[0]).join(' / ') : pictures[i][0];
      if (userAction) history.replaceState(null,'',fragment);
      syncNavigation();
      options.forEach((b,k)=>b.setAttribute('aria-pressed',String(modes[k][0] === i)));
      frame.replaceChildren();
      frame.classList.toggle('split',i===-1);
      open.hidden = i===-1;
      if (i!==-1) {
        frame.append(photo(pictures[i]));
        open.href = pictures[i][1];
        hint.textContent = pair ? (item.panorama ? pictures[i][2] : pictures[i][2].split(' · ').pop()) : pictures[i][2];
        return;
      }
      const left = elem('div',null,'left');
      left.append(photo(pictures[0]));
      const handle = elem('span','‹ ›','handle');
      handle.setAttribute('aria-hidden','true');
      const slider = elem('input');
      slider.type = 'range';
      slider.min = '0';
      slider.max = '100';
      slider.value = '50';
      slider.setAttribute('aria-label',t('Ποσοστό της αριστερής εικόνας','Anteil des linken Bildes'));
      function update() {
        frame.style.setProperty('--split',slider.value+'%');
        slider.setAttribute('aria-valuetext',pictures[0][0]+' '+slider.value+' %, '+pictures[1][0]+' '+(100-slider.value)+' %');
      }
      slider.addEventListener('input',update);
      update();
      frame.append(photo(pictures[1]),left,handle,slider);
      hint.textContent = t('Σύρε τη γραμμή ή διάλεξε εικόνα.','Trennlinie verschieben oder Einzelbild wählen.');
    }
    const label = elem('div',null,'pair-label');
    if (pair) {
      label.append(elem('span',pictures[0][0]),elem('span',pictures[1][0]));
    }
    controls.append(...options);
    controls.hidden = modes.length === 1;
    host.replaceChildren(frame,controls,caption);
    const requestedIndex = names.indexOf(requested);
    show(requestedIndex >= 0 && requestedIndex < pictures.length ? requestedIndex : modes[0][0]);
    if (pair) frame.after(label);
  }

  let selected, fragment, view;
  const tabs = Array.from($('releases').children);
  const links = Array.from($('langs').children);
  // Release notes are not a playable release or a review subject.
  const changes = $('changes');
  const noteVersion = document.querySelector('meta[name="koroni-notes"]').content;
  function syncNavigation() {
    const details = changes.open ? '&info=' + noteVersion : '';
    const focus = changes.open && !location.hash ? '' : (fragment || '');
    for (const a of links) a.href = '?lang=' + a.lang + details + focus;
    if (selected && fragment) {
      const label = changes.open && !location.hash
        ? $('notesTitle').textContent + ' · K09-110'
        : selected.name + ' · ' + title + ' ' + version(selected);
      document.title = label + ' · Κορώνη 3D';
    }
  }
  function showChanges() {
    changes.open = new URLSearchParams(location.search).get('info') === noteVersion;
    changes.addEventListener('toggle', () => {
      const current = new URL(location.href);
      if (changes.open) current.searchParams.set('info', noteVersion);
      else current.searchParams.delete('info');
      if (current.href !== location.href) history.replaceState(null, '', current.href);
      syncNavigation();
    });
    $('notesTitle').textContent = t('Κίνηση και εκδόσεις', 'Bewegung und Versionen');
    $('notesDate').textContent = t('Ενημέρωση ', 'Hinweise ') + noteVersion + ' · 29.12.2026';
    $('notesIntro').textContent = t(
      'Η δημόσια περιήγηση παραμένει στην 08. Οι δέκα εργασίες K09-101 έως K09-110 ελέγχθηκαν σε εσωτερική δοκιμή στον φυλλομετρητή.',
      'Öffentlich spielbar bleibt Version 08. Die zehn Aufgaben K09-101 bis K09-110 wurden in einer internen Browserfassung geprüft.');
    const entries = [
      ['101–104', t('Κάμερα και κίνηση', 'Kamera und Bewegung'),
        t('Εναλλαγή πρώτου και τρίτου προσώπου, μενού εκδόσεων και Motion Matching με 14 δοκιμαστικές κινήσεις.',
          'Wechsel zwischen Ego- und Third-Person-Ansicht, Versionsmenü und Motion Matching mit 14 eigenen Testbewegungen.')],
      ['105–108', t('Βήματα και άλματα', 'Schritte und Sprünge'),
        t('Έλεγχος εκκίνησης, στροφής, κίνησης των άκρων στο σπριντ, άλματος και επαφής των ποδιών με το έδαφος.',
          'Anlaufen, Wenden, Arm- und Beinbewegungen beim Sprint, Springen und Bodenkontakt wurden geprüft.')],
      ['109–110', t('Σύγκριση στο ίδιο σημείο', 'Vergleich am selben Ort'),
        t('Αλλαγή μεταξύ δύο δοκιμαστικών εκδόσεων με διατήρηση θέσης και κατεύθυνσης. Το σχόλιο παραμένει προσχέδιο μέχρι να το στείλει ο χρήστης.',
          'Beim Wechsel der beiden Teststände bleiben Position und Blickrichtung erhalten. Die Rückmeldung bleibt bis zum manuellen Absenden ein Entwurf.')]
    ];
    for (const [ids, label, copy] of entries) {
      const dt = elem('dt', label);
      dt.append(elem('small', 'K09-' + ids));
      $('notesList').append(dt, elem('dd', copy));
    }
    $('notesLimit').textContent = t(
      'Η δοκιμή έγινε χωρίς Unreal Engine. Η έγκριση για νέα γραφικά και η δημόσια έκδοση του παιχνιδιού εκκρεμούν.',
      'Die Testfassung läuft ohne Unreal Engine. Die Freigaben für neue Grafik und für eine neue öffentliche Spielfassung stehen noch aus.');
    $('notesLinks').setAttribute('aria-label', t('Πρόοδος και συνεργασία','Fortschritt und Mitarbeit'));
    $('notesLinks').replaceChildren(
      link(t('Έλεγχοι στο GitHub', 'Prüfberichte auf GitHub'), repo+'/issues/4'),
      link(t('Hermes · Οδηγίες ', 'Hermes · Anleitung ') + noteVersion, repo+'/blob/plan/koroni-09/docs/atlas-09/Hermes.md'));
  }
  const version = item => item.sha === base ? '08' : '09';
  const reviewName = item => 'KORONI-'+version(item)+'-'+item.key+'-'+item.sha.slice(0,7);
  const address = () => 'https://koroni-3d.github.io/versions/?lang='+lang+fragment;
  function paint() {
    const [key,mode] = location.hash.slice(1).split('/');
    const item = [...inventory,...shops].find(x=>x.key===key) || inventory[0];
    selected = item;
    if ($('confirm').open) $('confirm').close();
    const is08 = item.sha === base;
    const list = is08 ? shops : inventory;
    const ver = version(item);
    for (const a of links) {
      selectLink(a,a.lang===lang);
    }
    selectLink(tabs[0],!is08);
    selectLink(tabs[1],is08);
    tabs[+is08].href = '#'+item.key;
    $('summary').textContent = is08 ?
      t('Η 08 είναι η έκδοση που μπορείς να περπατήσεις. Σύγκρινε έξι σημεία με εικόνες της 07 και αποδόσεις του Blender.',
        '08 ist begehbar. Vergleiche sechs Orte mit den Bildern aus 07 und den Blender-Renderings.') :
      t('Τρεις μελέτες για την 09. Τα κουμπιά ελέγχου αφορούν την επιλεγμένη εικόνα.',
        'Drei Untersuchungen für 09. Die Rückmeldung bezieht sich auf das ausgewählte Bild.');
    const focused = $('places').contains(document.activeElement);
    $('places').replaceChildren(...list.map(x=>{
      const a = elem('a',x.label);
      a.href = '#'+x.key;
      selectLink(a,x===item);
      return a;
    }));
    if (focused) $('places').querySelector('[aria-current]').focus({preventScroll:true});
    $('tag').textContent = (is08?'08':item.key)+' · '+item.kind;
    $('name').textContent = item.name;
    $('result').textContent = item.text;
    $('limit').textContent = item.limit;
    $('routes').hidden = item.key !== 'K09-003';
    $('routes').open = false;
    $('links').replaceChildren(...item.links.map(([text,url])=>link(text,url)));
    if (item.issue) $('links').append(link('GitHub #'+item.issue,repo+'/issues/'+item.issue));
    gallery(item,item.key === key ? mode : null);
    $('record').replaceChildren(t('Έκδοση ','Stand ')+ver+' · '+(is08?'28.12.2026':'29.12.2026')+' · ',
      link(item.sha.slice(0,7),repo+'/commit/'+item.sha));
    $('comments').href = repo+'/issues?q='+encodeURIComponent('is:issue in:title "'+reviewName(item)+'"');
    $('comments').textContent = t('Σχόλια στο GitHub','Rückmeldungen auf GitHub');
    $('accept').textContent = t('Επιβεβαίωση προβολής','Ansicht bestätigen');
    $('notice').textContent = t('Η επιβεβαίωση αφορά μόνο την επιλεγμένη προβολή. Καταγράφεται δημόσια όταν υποβάλεις ο ίδιος το θέμα στο GitHub. Δεν εγκρίνει το κτίριο ούτε αλλάζει την περιήγηση.',
      'Die Bestätigung gilt nur für die gewählte Ansicht. Sie wird öffentlich, wenn du den Eintrag selbst auf GitHub absendest. Sie gibt kein Gebäude frei und ändert den Rundgang nicht.');
  }
  function respond(ok) {
    const item = selected;
    const ver = version(item);
    const topic = item.name+' · '+item.kind+' · '+view;
    const intent = ok ? t('Επιβεβαίωση','Bestätigung') : t('Διόρθωση','Korrektur');
    const subject = '['+reviewName(item)+'] '+intent+' · '+item.name+' · '+view;
    const message = ok ?
      t('Είδα την επιλεγμένη προβολή και επιβεβαιώνω ότι την έλεγξα.','Ich habe die gewählte Ansicht gesehen und bestätige meine Durchsicht.') :
      t('Ζητώ διόρθωση στην επιλεγμένη προβολή.','Ich bitte um eine Korrektur der gewählten Ansicht.');
    const body = [
      message,'',topic, address(), repo+'/commit/'+item.sha,
      ...(item.panorama ? ['08 · '+repo+'/commit/'+base] : []),
      ...(item.sha===geo ? [atlas('README.md')] : []),
      ...(item.issue ? [repo+'/issues/'+item.issue] : []),'',
      t('Η απάντηση αφορά μόνο την προβολή. Δεν αποτελεί έγκριση κτιρίου ή δημοσίευσης.',
        'Meine Rückmeldung betrifft nur diese Ansicht. Sie erteilt keine Gebäude- oder Veröffentlichungsfreigabe.'),
      ...(ok ? [] : ['',t('Τι χρειάζεται διόρθωση και ποια είναι η πηγή μου','Was korrigiert werden sollte und woher ich es weiß'),''])
    ].join('\n');
    $('subject').textContent = ver+' · '+topic;
    $('question').textContent = ok ? t('Είδες την προβολή;','Ansicht geprüft?') : t('Τι χρειάζεται διόρθωση;','Was soll korrigiert werden?');
    $('explain').textContent = message;
    $('privacy').textContent = t('Θα ανοίξει ένα προσυμπληρωμένο θέμα στο GitHub. Συνδέσου, έλεγξε το κείμενο και υπέβαλέ το για να καταγραφεί δημόσια με το όνομά σου. Μην προσθέσεις ιδιωτικά στοιχεία.',
      'Auf GitHub öffnet sich ein vorausgefüllter Eintrag. Melde dich dort an, prüfe den Text und sende ihn ab. Erst dann ist deine Rückmeldung mit deinem GitHub-Namen öffentlich. Bitte keine privaten Angaben eintragen.');
    $('github').href = repo+'/issues/new?'+new URLSearchParams({title:subject,body});
    $('github').textContent = t('Συνέχεια στο GitHub','Weiter zu GitHub');
    $('confirm').showModal();
  }
  document.documentElement.lang = lang;
  $('title').textContent = title;
  $('home').href = '../?lang='+lang;
  $('walk').href = start;
  $('walk').textContent = button08;
  $('langs').setAttribute('aria-label',t('Γλώσσα','Sprache'));
  $('releases').setAttribute('aria-label',title);
  $('places').setAttribute('aria-label',t('Θέματα και τοποθεσίες','Themen und Orte'));
  tabs[0].lastElementChild.textContent = t('Μελέτες','Arbeitsstand');
  tabs[1].lastElementChild.textContent = t('Σύγκριση με την 07','Vergleich mit 07');
  $('routes').querySelector('summary').textContent = t('Αυτόματη διαδρομή σε 16 σκηνές', 'Automatische Route in 16 Szenen');
  $('routes').querySelector('p').textContent = t(
    'Σε έξι σκηνές δεν συνδέθηκε η είσοδος του ναού με το δίκτυο διαδρομών (περ. 1690, περ. 1750, 1797, 1829, 1835 και 1898). Η ελεύθερη κίνηση χρειάζεται χωριστό έλεγχο.',
    'In sechs Szenen scheitert die automatische Route am Zugang zur Kirche (um 1690, um 1750, 1797, 1829, 1835 und 1898). Das freie Gehen muss gesondert geprüft werden.');
  $('sources').replaceChildren(
    link(t('Σχέδιο και πρόοδος 09','Plan und Status 09'),repo+'/issues/4'),
    link(t('Σύγκριση εικόνων 07–08','Bildnachweise 07–08'),repo+'/blob/'+base+'/docs/Marktgasse.md'),
    link(t('Χάρτες και άδειες','Karten und Lizenzen'),atlas('daten/README.md')),
    link(t('Πηγές 08','Quellen 08'),repo+'/blob/'+base+'/docs/'+t('PIGES','QUELLEN')+'.md'));
  $('change').textContent = t('Ζήτησε διόρθωση','Korrektur melden');
  $('cancel').textContent = t('Ακύρωση','Abbrechen');
  $('cancel').onclick = ()=>$('confirm').close();
  $('accept').onclick = ()=>respond(true);
  $('change').onclick = ()=>respond(false);
  $('github').onclick = ()=>$('confirm').close();
  showChanges();
  window.addEventListener('hashchange',paint);
  paint();
  $('fallback').hidden = true;
  $('review').hidden = false;
})();
