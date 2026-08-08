// Typewriter animation
const typewriterText = {
    title: "VOTE YOUR FUTURE, DIGITALLY",
    subtitle: "Secure, Easy and Accessible Voting"
};

function typeWriterEffect(element, text, delay = 100) {
    let index = 0;
    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, delay);
        }
    }
    type();
}
document.addEventListener("DOMContentLoaded", () => {
    const typewriterTitle = document.getElementById("typewriter");
    const subtitleElement = document.getElementById("subtitle");

    typeWriterEffect(typewriterTitle, typewriterText.title, 100);
    setTimeout(() => {
        subtitleElement.textContent = typewriterText.subtitle;
    }, typewriterText.title.length * 100 + 500);
});

// Language translations (unchanged as already provided)


// Language translations
const translations = {
    en: {
        "logo-text": "VOTERS' SERVICE PORTAL",
        "typewriter": "VOTE YOUR FUTURE, DIGITALLY",
        "subtitle": "Secure, Easy and Accessible Voting",
        "login-button": "Login",
        "register-button": "Register",
        "language-label": "Choose Language:"
    },
    hi: {
        "logo-text": "मतदाता सेवा पोर्टल",
        "typewriter": "अपना भविष्य चुनें, डिजिटल रूप से",
        "subtitle": "सुरक्षित, आसान और सुलभ मतदान",
        "login-button": "लॉगिन",
        "register-button": "रजिस्टर करें",
        "language-label": "भाषा चुनें:"
    },
    mr: {
        "logo-text": "मतदार सेवा पोर्टल",
        "typewriter": "तुमचे भविष्य निवडा, डिजिटल स्वरूपात",
        "subtitle": "सुरक्षित, सोपे आणि सुलभ मतदान",
        "login-button": "लॉगिन",
        "register-button": "नोंदणी करा",
        "language-label": "भाषा निवडा:"
    },
    gu: {
        "logo-text": "મતદાર સેવા પોર્ટલ",
        "typewriter": "તમારું ભવિષ્ય પસંદ કરો, ડિજિટલ રીતે",
        "subtitle": "સુરક્ષિત, સરળ અને સુલભ મતદાન",
        "login-button": "લોગિન",
        "register-button": "નોંધણી કરો",
        "language-label": "ભાષા પસંદ કરો:"
    },
    ta: {
        "logo-text": "தேர்தல் சேவை வலைதளம்",
        "typewriter": "உங்கள் எதிர்காலத்தைத் தேர்ந்தெடுக்கவும், டிஜிட்டலாக",
        "subtitle": "பாதுகாப்பானது, எளிதானது மற்றும் அணுகக்கூடிய வாக்குமூலம்",
        "login-button": "உள்நுழைக",
        "register-button": "பதிவு செய்யவும்",
        "language-label": "மொழியைத் தேர்ந்தெடுக்கவும்:"
    },
    bn: {
        "logo-text": "ভোটার পরিষেবা পোর্টাল",
        "typewriter": "আপনার ভবিষ্যৎ বেছে নিন, ডিজিটালি",
        "subtitle": "নিরাপদ, সহজ এবং প্রবেশযোগ্য ভোটিং",
        "login-button": "লগইন করুন",
        "register-button": "নিবন্ধন করুন",
        "language-label": "ভাষা বেছে নিন:"
    },
    as: {
        "logo-text": "ভোটাৰ সেৱা প’ৰ্টেল",
        "typewriter": "আপোনাৰ ভৱিষ্যৎ বাছনি কৰক, ডিজিটেলভাৱে",
        "subtitle": "নিৰাপদ, সহজ আৰু সহজলভ্য ভোটিং",
        "login-button": "লগইন কৰক",
        "register-button": "নিবন্ধন কৰক",
        "language-label": "ভাষা বাছনি কৰক:"
    },   
};

function translateContent(language) {
    const elementsToTranslate = Object.keys(translations[language]);
    elementsToTranslate.forEach((id) => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = translations[language][id];
        }
    });
}

document.getElementById("language").addEventListener("change", (event) => {
    const selectedLanguage = event.target.value;
    translateContent(selectedLanguage);
});
