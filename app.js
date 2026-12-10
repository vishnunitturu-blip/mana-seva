
// ==========================================
// MANA SEVA - BUSINESS CONFIGURATION
// ==========================================

const BUSINESS_PHONE = '919966700668';

// ==========================================
// LANGUAGE TRANSLATIONS
// ==========================================

const translations = {

    te: {
        hero: 'సంప్రదాయం • సేవ • నమ్మకం',
        intro: 'నిట్టూరు రంగస్వామి · రైల్వే కోడూరు',
        years: 'సంవత్సరాల అనుభవం',
        team: 'మేళం సభ్యులు',
        request: 'సేవ కోసం సంప్రదించండి',
        services: 'మా సేవలు',
        quote: 'ధరల కోసం సంప్రదించండి',
        name: 'మీ పేరు',
        service: 'సేవ',
        date: 'తేదీ',
        time: 'సమయం',
        location: 'గ్రామం / కార్యక్రమ స్థలం',
        notes: 'అదనపు వివరాలు / కార్యక్రమ వ్యవధి',
        preview: 'సందేశం చూడండి',

        notice: 'యజమాని నిర్ధారించిన తర్వాత మాత్రమే బుకింగ్ ఖరారు అవుతుంది.',

        copy: 'కాపీ చేయండి',
        send: 'WhatsApp ద్వారా పంపండి',
        about: 'మా గురించి',

        bio: 'నిట్టూరు రంగస్వామి గారు రైల్వే కోడూరులో Cherry Hair Style నిర్వహిస్తున్నారు. 15+ సంవత్సరాల అనుభవంతో క్షౌర సేవలు, డ్రమ్స్ మరియు క్లారినెట్ సంగీత సేవలు అందిస్తున్నారు.',

        call: 'ఫోన్ చేయండి',
        install: 'యాప్ ఇన్‌స్టాల్ చేయండి',

        missing: 'వ్యాపార ఫోన్ నంబర్ ఇంకా జోడించలేదు.',
        copied: 'సందేశం కాపీ అయింది.',
        copyFail: 'సందేశాన్ని ఎంచుకుని కాపీ చేయండి.',

        hoursTitle: 'షాప్ పని వేళలు',
        hours: 'బుధవారం నుంచి సోమవారం: ఉదయం 6:30 – రాత్రి 9:30',
        closed: 'మంగళవారం: సెలవు',

        eventHours: 'మేళం మరియు కార్యక్రమాల సేవల లభ్యత కోసం సంప్రదించండి.',

        closedError: 'మంగళవారం షాప్‌కు సెలవు.',

        timeError: 'షాప్ హెయిర్ కట్ కోసం ఉదయం 6:30 నుంచి రాత్రి 9:30 మధ్య సమయాన్ని ఎంచుకోండి.',

        directions: 'దారి చూపించండి'
    },

    en: {
        hero: 'Tradition • Service • Trust',
        intro: 'Nitturu Rangaswamy · Railway Kodur',
        years: 'Years of experience',
        team: 'Music team members',
        request: 'Request a service',
        services: 'Our services',
        quote: 'Contact for quotation',
        name: 'Your name',
        service: 'Service',
        date: 'Date',
        time: 'Time',
        location: 'Village / event location',
        notes: 'Additional details / event duration',
        preview: 'Preview enquiry',

        notice: 'A booking is confirmed only when the owner agrees.',

        copy: 'Copy message',
        send: 'Send via WhatsApp',
        about: 'About us',

        bio: 'Nitturu Rangaswamy runs Cherry Hair Style in Railway Kodur. With 15+ years of experience, he offers barbering and traditional music services featuring drums and clarinet.',

        call: 'Call the owner',
        install: 'Install app',

        missing: 'The business phone number has not been configured yet.',
        copied: 'Message copied.',
        copyFail: 'Please select and copy the message manually.',

        hoursTitle: 'Shop opening hours',
        hours: 'Wednesday–Monday: 6:30 AM – 9:30 PM',
        closed: 'Tuesday: Closed',

        eventHours: 'Music and ceremony services: contact for availability.',

        closedError: 'The barber shop is closed on Tuesdays.',

        timeError: 'Choose a time between 6:30 AM and 9:30 PM for shop haircuts.',

        directions: 'Get directions'
    }
};

// ==========================================
// SHOP TIMING VALIDATION
// ==========================================

function shopError(service, day, time, t) {

    if (service !== '0') {
        return '';
    }

    if (new Date(day + 'T12:00:00').getDay() === 2) {
        return t.closedError;
    }

    if (time < '06:30' || time > '21:30') {
        return t.timeError;
    }

    return '';
}

// ==========================================
// BUSINESS SERVICES
// ==========================================

const services = [

    [
        '✂',
        'క్షౌర సేవలు',
        'Barber shop',
        'హెయిర్ కట్, షేవింగ్',
        'Haircuts and shaving'
    ],

    [
        '♧',
        'పిల్లల హెయిర్ కట్',
        'Children’s haircuts',
        'పుట్టు వెంట్రుకల కార్యక్రమాలు',
        'Traditional first haircut ceremonies'
    ],

    [
        '♫',
        'పెళ్లి మేళం',
        'Wedding music',
        'డ్రమ్స్, క్లారినెట్',
        'Drums and clarinet'
    ],

    [
        '♪',
        'పండుగ మేళం',
        'Festival music',
        'శ్రీరామ నవమి, వినాయక చవితి',
        'Sri Rama Navami, Vinayaka Chavithi'
    ],

    [
        '◇',
        'అంత్యక్రియల సేవలు',
        'Funeral music',
        'గౌరవప్రదమైన సంగీత సేవలు',
        'Respectful traditional music services'
    ]
];

// ==========================================
// APPLICATION VARIABLES
// ==========================================

const $ = id => document.getElementById(id);

let lang = 'te';
let message = '';
let installPrompt;

const form = $('form');
const date = form.elements.date;

// ==========================================
// CURRENT DATE
// ==========================================

function today() {

    const d = new Date();

    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

date.min = today();

// ==========================================
// RENDER APPLICATION
// ==========================================

function render() {

    const t = translations[lang];
    const i = lang === 'te' ? 1 : 2;

    document.documentElement.lang = lang;

    $('lang').textContent =
        lang === 'te' ? 'English' : 'తెలుగు';

    document.querySelectorAll('[data-t]').forEach(e => {
        e.textContent = t[e.dataset.t];
    });

    const selected = form.elements.service.value;

    $('services').replaceChildren();
    form.elements.service.replaceChildren();

    services.forEach((s, n) => {

        const card = document.createElement('article');
        card.className = 'service';

        const icon = document.createElement('div');
        icon.className = 'symbol';
        icon.textContent = s[0];

        const h = document.createElement('h3');
        h.textContent = s[i];

        const p = document.createElement('p');
        p.textContent = s[i + 2];

        const b = document.createElement('button');
        b.textContent = t.request;

        b.onclick = () => {

            form.elements.service.value = n;

            $('result').hidden = true;
            $('status').textContent = '';

            location.hash = 'enquiry';
        };

        card.append(icon, h, p, b);

        $('services').append(card);

        form.elements.service.add(new Option(s[i], n));

    });

    if (selected) {
        form.elements.service.value = selected;
    }

    $('result').hidden = true;
    $('status').textContent = '';
}

render();

// ==========================================
// LANGUAGE SWITCH
// ==========================================

$('lang').onclick = () => {

    lang = lang === 'te' ? 'en' : 'te';

    render();
};

// ==========================================
// SERVICE ENQUIRY FORM
// ==========================================

form.onsubmit = e => {

    e.preventDefault();

    date.min = today();

    if (!form.reportValidity()) {
        return;
    }

    const t = translations[lang];
    const f = new FormData(form);

    const error = shopError(
        f.get('service'),
        f.get('date'),
        f.get('time'),
        t
    );

    if (error) {

        $('result').hidden = true;
        $('status').textContent = error;

        return;
    }

    $('status').textContent = '';

    message = [

        t.request,

        `${t.name}: ${f.get('name')}`,

        `${t.service}: ${services[Number(f.get('service'))][lang === 'te' ? 1 : 2]}`,

        `${t.date}: ${f.get('date')}`,

        `${t.time}: ${f.get('time')}`,

        `${t.location}: ${f.get('location')}`,

        `${t.notes}: ${f.get('notes')}`

    ].join('\n');

    $('message').textContent = message;
    $('result').hidden = false;
};

// ==========================================
// RESET ENQUIRY PREVIEW
// ==========================================

form.addEventListener('input', () => {

    $('result').hidden = true;
    $('status').textContent = '';
});

// ==========================================
// COPY ENQUIRY MESSAGE
// ==========================================

$('copy').onclick = async () => {

    try {

        await navigator.clipboard.writeText(message);

        $('status').textContent =
            translations[lang].copied;

    } catch {

        $('status').textContent =
            translations[lang].copyFail;
    }
};

// ==========================================
// WHATSAPP INTEGRATION
// ==========================================

$('send').onclick = () => {

    if (!BUSINESS_PHONE) {

        $('status').textContent =
            translations[lang].missing;

        return;
    }

    window.open(
        'https://wa.me/' +
        BUSINESS_PHONE +
        '?text=' +
        encodeURIComponent(message),
        '_blank',
        'noopener'
    );
};

// ==========================================
// DIRECT PHONE CALL
// ==========================================

$('call').onclick = () => {

    if (BUSINESS_PHONE) {

        location.href = 'tel:+' + BUSINESS_PHONE;

    } else {

        $('status').textContent =
            translations[lang].missing;

        $('status').scrollIntoView();
    }
};

// ==========================================
// PWA INSTALLATION
// ==========================================

window.addEventListener('beforeinstallprompt', e => {

    e.preventDefault();

    installPrompt = e;

    $('install').hidden = false;
});

$('install').onclick = async () => {

    if (installPrompt) {

        await installPrompt.prompt();

        installPrompt = null;

        $('install').hidden = true;
    }
};

// ==========================================
// SERVICE WORKER - OFFLINE FUNCTIONALITY
// ==========================================

if ('serviceWorker' in navigator) {

    navigator.serviceWorker
        .register('./sw.js')
        .catch(console.warn);
}
