

// Translation Data
const translations = {
    en: {
        login: "Login",
        register: "Register",
        voterId: "Enter Voter ID",
        name: "Enter Name",
        password: "Enter Password",
        aadhaarNo: "Enter Aadhaar Number",
        phoneNumber: "Enter Phone Number",
        otp: "Enter OTP",
        createPassword: "Create Password",
        confirmPassword: "Confirm Password",
        termsConditions: "I agree to the terms & conditions",
        loginMessage: "Don't have an account? Register",
        registerMessage: "Already have an account? Login",
        submitLogin: "Login successful!",
        submitRegistration: "Registration successful!",
        invalidPassword: "Password must contain at least 8 characters, including uppercase, lowercase, number, and symbol.",
        mismatchedPassword: "Passwords do not match.",
    },
    hi: {
        login: "लॉग इन करें",
        register: "पंजीकरण करें",
        voterId: "मतदाता आईडी दर्ज करें",
        name: "नाम दर्ज करें",
        password: "पासवर्ड दर्ज करें",
        aadhaarNo: "आधार नंबर दर्ज करें",
        phoneNumber: "फ़ोन नंबर दर्ज करें",
        otp: "ओटीपी दर्ज करें",
        createPassword: "पासवर्ड बनाएं",
        confirmPassword: "पासवर्ड की पुष्टि करें",
        termsConditions: "मैं नियम और शर्तों से सहमत हूं",
        loginMessage: "खाता नहीं है? पंजीकरण करें",
        registerMessage: "पहले से ही खाता है? लॉगिन करें",
        submitLogin: "लॉगिन सफल!",
        submitRegistration: "पंजीकरण सफल!",
        invalidPassword: "पासवर्ड में कम से कम 8 वर्ण, एक बड़ा अक्षर, एक छोटा अक्षर, एक संख्या और एक प्रतीक होना चाहिए।",
        mismatchedPassword: "पासवर्ड मेल नहीं खाते।",
    },
    mr: {
        login: "लॉगिन करा",
        register: "नोंदणी करा",
        voterId: "मतदार ओळखपत्र क्रमांक भरा",
        name: "नाव भरा",
        password: "पासवर्ड भरा",
        aadhaarNo: "आधार क्रमांक भरा",
        phoneNumber: "फोन क्रमांक भरा",
        otp: "ओटीपी भरा",
        createPassword: "पासवर्ड तयार करा",
        confirmPassword: "पासवर्डची पुष्टी करा",
        termsConditions: "मी अटी व शर्ती मान्य करतो",
        loginMessage: "अजून खाते नाही? नोंदणी करा",
        registerMessage: "आधीच खाते आहे? लॉगिन करा",
        submitLogin: "लॉगिन यशस्वी!",
        submitRegistration: "नोंदणी यशस्वी!",
        invalidPassword: "पासवर्ड किमान 8 वर्णांचा असावा, ज्यात एक मोठा अक्षर, एक लहान अक्षर, एक संख्या आणि एक चिन्ह असले पाहिजे.",
        mismatchedPassword: "पासवर्ड जुळत नाहीत.",
    },
    gu: {
        login: "પ્રવેશ કરો",
        register: "નોંધણી કરો",
        voterId: "મતદાર આઈડી દાખલ કરો",
        name: "નામ દાખલ કરો",
        password: "પાસવર્ડ દાખલ કરો",
        aadhaarNo: "આધાર નંબર દાખલ કરો",
        phoneNumber: "ફોન નંબર દાખલ કરો",
        otp: "ઓટિપિ દાખલ કરો",
        createPassword: "પાસવર્ડ બનાવો",
        confirmPassword: "પાસવર્ડ પુષ્ટિ કરો",
        termsConditions: "હું શરતો સ્વીકારું છું",
        loginMessage: "ખાતું નથી? નોંધણી કરો",
        registerMessage: "પહેલેથી જ ખાતું છે? પ્રવેશ કરો",
        submitLogin: "પ્રવેશ સફળ!",
        submitRegistration: "નોંધણી સફળ!",
        invalidPassword: "પાસવર્ડમાં ઓછામાં ઓછા 8 અક્ષરો હોવા જોઈએ, જેમાં મોટા અક્ષર, નાના અક્ષર, એક નંબર અને એક ચિહ્ન હોવું જોઈએ.",
        mismatchedPassword: "પાસવર્ડ મેળ ખાતા નથી.",
    },
    ta: {
        login: "உள்நுழையவும்",
        register: "பதிவு செய்யவும்",
        voterId: "வாக்காளர் அடையாள அட்டை பதிவுசெய்க",
        name: "பெயரை உள்ளிடவும்",
        password: "கடவுச்சொல்லை உள்ளிடவும்",
        aadhaarNo: "ஆதார் எண்ணை உள்ளிடவும்",
        phoneNumber: "தொலைபேசி எண்ணை உள்ளிடவும்",
        otp: "OTP ஐ உள்ளிடவும்",
        createPassword: "கடவுச்சொல்லை உருவாக்கவும்",
        confirmPassword: "கடவுச்சொல்லை உறுதிப்படுத்தவும்",
        termsConditions: "நான் விதிமுறைகள் மற்றும் நிபந்தனைகளுக்கு ஒப்புக்கொள்கிறேன்",
        loginMessage: "கணக்கு இல்லையா? பதிவு செய்யவும்",
        registerMessage: "ஏற்கனவே ஒரு கணக்கு உண்டா? உள்நுழையவும்",
        submitLogin: "உள்நுழைவு வெற்றிகரமாக முடிந்தது!",
        submitRegistration: "பதிவு வெற்றிகரமாக முடிந்தது!",
        invalidPassword: "கடவுச்சொல்லில் குறைந்தது 8 எழுத்துக்கள், பெரிய எழுத்து, சிறிய எழுத்து, எண் மற்றும் ஒரு குறியீடு இருக்க வேண்டும்.",
        mismatchedPassword: "கடவுச்சொற்கள் பொருந்தவில்லை.",
    },
    bn: {
        login: "লগ ইন করুন",
        register: "নিবন্ধন করুন",
        voterId: "ভোটার আইডি প্রবেশ করুন",
        name: "নাম প্রবেশ করুন",
        password: "পাসওয়ার্ড প্রবেশ করুন",
        aadhaarNo: "আধার নম্বর প্রবেশ করুন",
        phoneNumber: "ফোন নম্বর প্রবেশ করুন",
        otp: "ওটিপি প্রবেশ করুন",
        createPassword: "পাসওয়ার্ড তৈরি করুন",
        confirmPassword: "পাসওয়ার্ড নিশ্চিত করুন",
        termsConditions: "আমি শর্তাবলীতে সম্মত",
        loginMessage: "অ্যাকাউন্ট নেই? নিবন্ধন করুন",
        registerMessage: "ইতিমধ্যে একটি অ্যাকাউন্ট আছে? লগ ইন করুন",
        submitLogin: "লগইন সফল!",
        submitRegistration: "নিবন্ধন সফল!",
        invalidPassword: "পাসওয়ার্ডে অন্তত ৮টি অক্ষর থাকতে হবে, যার মধ্যে বড় অক্ষর, ছোট অক্ষর, সংখ্যা এবং একটি চিহ্ন থাকতে হবে।",
        mismatchedPassword: "পাসওয়ার্ড মেলে না।",
    },
};

// Function to switch language
function switchLanguage(lang) {
    document.querySelectorAll("[data-translate]").forEach((element) => {
        const key = element.getAttribute("data-translate");
        element.textContent = translations[lang][key] || key;
    });
}

// Set default language
document.addEventListener("DOMContentLoaded", () => {
    const defaultLanguage = "en";
    switchLanguage(defaultLanguage);
});

// Add event listener to language selector
document.getElementById("languageSelector").addEventListener("change", (e) => {
    const selectedLanguage = e.target.value;
    switchLanguage(selectedLanguage);
});
