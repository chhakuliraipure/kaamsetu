import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Home, User, MessageCircle, Wallet, MapPin, Clock, Star, Phone, Camera,
  CheckCircle, ChevronLeft, ChevronRight, ChevronDown, Globe, LogOut, Bell,
  Navigation, Shield, AlertTriangle, X, Check, Search, ArrowLeft, Plus,
  ThumbsUp, Send, Loader2, Languages, Briefcase, Wrench
} from "lucide-react";

/* ============================================================
   TRANSLATIONS — 6 languages
   ============================================================ */
const LANGS = [
  { code: "en", native: "English", label: "English" },
  { code: "hi", native: "हिन्दी", label: "Hindi" },
  { code: "mr", native: "मराठी", label: "Marathi" },
  { code: "ta", native: "தமிழ்", label: "Tamil" },
  { code: "te", native: "తెలుగు", label: "Telugu" },
  { code: "bn", native: "বাংলা", label: "Bengali" }
];

const T = {
  en: {
    appName: "KaamSaathi", tagline: "Find work. Get work done. Simply.",
    selectLanguageTitle: "Choose your language", selectLanguageSub: "You can change this anytime",
    continueBtn: "Continue", loginTitle: "Welcome", loginSub: "Enter your details to get started",
    nameLabel: "Your Name", namePh: "e.g. Ramesh Kumar", phoneLabel: "Mobile Number", phonePh: "10-digit mobile number",
    sendOtp: "Send OTP", otpLabel: "Enter OTP", otpHint: "Demo OTP: 1234", verifyBtn: "Verify & Continue",
    roleTitle: "What do you want to do?", roleSub: "You can switch anytime from Home",
    roleCustomerTitle: "I need work done", roleCustomerDesc: "Post a small job and find a worker nearby",
    roleWorkerTitle: "I want to work", roleWorkerDesc: "Find daily work near your location",
    homeHelloPrefix: "Hello", postJobBtn: "Post a Job", postJobSub: "Get a worker for your task",
    findJobsBtn: "Find Jobs", findJobsSub: "See work available near you",
    recentActivity: "Recent Activity", noRecentActivity: "Nothing here yet. Get started above!",
    postJobHeader: "Post a Job", selectCategoryLabel: "What work do you need?",
    describeWorkLabel: "Describe the work", describeWorkPh: "e.g. Water pump not working, needs repair",
    locationLabel: "Where is the work?", useCurrentLocationBtn: "Use current location", locationPh: "Enter address or area",
    budgetLabel: "Your budget (₹)", budgetPh: "e.g. 300", whenLabel: "When do you need this?",
    whenNow: "Right now", whenSchedule: "Schedule later", addPhotoBtn: "Add photo (optional)",
    postJobSubmitBtn: "Post Job & Find Worker", searchingTitle: "Finding workers near you...",
    searchingSub: "This usually takes a few seconds", cancelSearchBtn: "Cancel",
    workerFoundTitle: "Worker Found!", viewAndAcceptHint: "Review and confirm to start",
    jobsDoneLabel: "jobs done", ratingLabel: "rating", distanceLabel: "away",
    acceptBtn: "Accept", declineBtn: "Decline", incomingRequestTitle: "New Job Request",
    newJobNearYou: "A job is waiting near you", estPay: "Estimated pay", secondsLeft: "seconds left",
    jobDetailsLabel: "Job Details", statusMatched: "Worker assigned", statusOnWay: "Worker on the way",
    statusInProgress: "Work in progress", statusAwaitingProof: "Waiting for proof of work",
    statusAwaitingConfirm: "Waiting for your confirmation", statusCompleted: "Job completed",
    startJobBtn: "Start Job", markOnWayBtn: "I'm on my way", markCompleteBtn: "Mark as Complete",
    uploadProofTitle: "Upload proof of work", uploadProofSub: "Take a photo of the completed work",
    choosePhotoBtn: "Choose Photo", submitProofBtn: "Submit & Request Payment",
    confirmCompletionBtn: "Confirm & Release Payment", confirmCompletionSub: "Check the photo before confirming",
    paymentReleasedMsg: "Payment released successfully!", extraWorkBtn: "Request extra payment",
    extraWorkTitle: "Extra Work Policy",
    extraWorkBody: "If extra work is needed beyond what was posted, the person who posted the job must approve and pay the extra amount before you continue.",
    extraWorkAmountLabel: "Extra amount (₹)", extraWorkReasonLabel: "Reason",
    extraWorkReasonPh: "e.g. Extra pipe fitting needed", sendRequestBtn: "Send Request",
    extraApprovedToast: "Extra amount approved and added!", chatNav: "Chat", walletNav: "Wallet",
    profileNav: "Profile", homeNav: "Home", jobsNav: "Jobs", typeMsgPh: "Type a message...", sendBtn: "Send",
    noChatsYet: "No conversations yet", quickReplyOnWay: "On my way", quickReplyDone: "Work is done",
    quickReplyOk: "Okay, thank you", walletTitle: "Wallet", balanceLabel: "Available Balance",
    withdrawBtn: "Withdraw to Bank", historyTitle: "Transaction History",
    escrowNote: "Payments are held safely until work is confirmed complete", profileTitle: "Profile",
    editProfileBtn: "Edit Profile", myLanguage: "Language", mySkillsLabel: "My Skills",
    skillsHint: "Select the work you can do", logoutBtn: "Log Out", goOnlineBtn: "Go Online",
    goOfflineBtn: "Go Offline", onlineStatusOn: "You're online and visible to customers",
    onlineStatusOff: "You're offline", nearbyJobsTitle: "Jobs Near You", noNearbyJobs: "No jobs nearby right now",
    backBtn: "Back", callBtn: "Call", chatBtn: "Chat", cancelJobBtn: "Cancel Job",
    rateExperienceTitle: "Rate your experience", rateWorkerPrompt: "How was the worker?",
    rateCustomerPrompt: "How was the customer?", submitRatingBtn: "Submit Rating", skipBtn: "Skip",
    trackingTitle: "Live Tracking", arrivingInLabel: "Arriving in", minutesShort: "min",
    policyBannerText: "Extra work beyond this job needs approval & extra payment", verifiedBadge: "Verified",
    myJobsTitle: "My Jobs", activeTab: "Active", historyTab: "History", noActiveJobs: "No active jobs right now",
    noHistoryJobs: "No completed jobs yet", guestContinue: "Continue as Guest",
    cat_water: "Water Pump / Plumbing", cat_electrical: "Electrical / Fan Work", cat_digging: "Digging Work",
    cat_construction: "Wall / Construction", cat_cleaning: "House Cleaning", cat_shifting: "Loading / Shifting",
    cat_gardening: "Gardening", cat_painting: "Painting Work", cat_other: "Other Work"
  },
  hi: {
    appName: "KaamSaathi", tagline: "काम खोजें। काम करवाएं। आसानी से।",
    selectLanguageTitle: "अपनी भाषा चुनें", selectLanguageSub: "आप इसे बाद में कभी भी बदल सकते हैं",
    continueBtn: "आगे बढ़ें", loginTitle: "स्वागत है", loginSub: "शुरू करने के लिए अपनी जानकारी भरें",
    nameLabel: "आपका नाम", namePh: "जैसे रमेश कुमार", phoneLabel: "मोबाइल नंबर", phonePh: "10 अंकों का मोबाइल नंबर",
    sendOtp: "OTP भेजें", otpLabel: "OTP डालें", otpHint: "डेमो OTP: 1234", verifyBtn: "वेरिफाई करें और आगे बढ़ें",
    roleTitle: "आप क्या करना चाहते हैं?", roleSub: "आप होम से कभी भी बदल सकते हैं",
    roleCustomerTitle: "मुझे काम करवाना है", roleCustomerDesc: "छोटा काम पोस्ट करें और पास के worker को पाएं",
    roleWorkerTitle: "मुझे काम करना है", roleWorkerDesc: "अपने आस-पास रोज़ का काम खोजें",
    homeHelloPrefix: "नमस्ते", postJobBtn: "काम पोस्ट करें", postJobSub: "अपने काम के लिए worker पाएं",
    findJobsBtn: "काम खोजें", findJobsSub: "अपने पास उपलब्ध काम देखें",
    recentActivity: "हाल की गतिविधि", noRecentActivity: "अभी कुछ नहीं है। ऊपर से शुरू करें!",
    postJobHeader: "काम पोस्ट करें", selectCategoryLabel: "आपको कौन सा काम चाहिए?",
    describeWorkLabel: "काम के बारे में बताएं", describeWorkPh: "जैसे - पानी का पंप खराब है, ठीक करवाना है",
    locationLabel: "काम कहाँ है?", useCurrentLocationBtn: "मौजूदा लोकेशन इस्तेमाल करें", locationPh: "पता या इलाका डालें",
    budgetLabel: "आपका बजट (₹)", budgetPh: "जैसे 300", whenLabel: "आपको कब चाहिए?",
    whenNow: "अभी", whenSchedule: "बाद में तय करें", addPhotoBtn: "फोटो जोड़ें (वैकल्पिक)",
    postJobSubmitBtn: "काम पोस्ट करें और Worker खोजें", searchingTitle: "आपके पास worker खोजे जा रहे हैं...",
    searchingSub: "इसमें आमतौर पर कुछ सेकंड लगते हैं", cancelSearchBtn: "रद्द करें",
    workerFoundTitle: "Worker मिल गया!", viewAndAcceptHint: "शुरू करने के लिए देखें और कन्फर्म करें",
    jobsDoneLabel: "काम पूरे किए", ratingLabel: "रेटिंग", distanceLabel: "दूर",
    acceptBtn: "स्वीकार करें", declineBtn: "मना करें", incomingRequestTitle: "नया काम का अनुरोध",
    newJobNearYou: "आपके पास एक काम इंतज़ार कर रहा है", estPay: "अनुमानित भुगतान", secondsLeft: "सेकंड बचे हैं",
    jobDetailsLabel: "काम का विवरण", statusMatched: "Worker तय हो गया", statusOnWay: "Worker रास्ते में है",
    statusInProgress: "काम चल रहा है", statusAwaitingProof: "काम का सबूत आने का इंतज़ार",
    statusAwaitingConfirm: "आपकी पुष्टि का इंतज़ार", statusCompleted: "काम पूरा हुआ",
    startJobBtn: "काम शुरू करें", markOnWayBtn: "मैं रास्ते में हूँ", markCompleteBtn: "काम पूरा हुआ बताएं",
    uploadProofTitle: "काम का सबूत अपलोड करें", uploadProofSub: "पूरे हुए काम की फोटो लें",
    choosePhotoBtn: "फोटो चुनें", submitProofBtn: "जमा करें और भुगतान माँगें",
    confirmCompletionBtn: "पुष्टि करें और भुगतान करें", confirmCompletionSub: "पुष्टि करने से पहले फोटो देख लें",
    paymentReleasedMsg: "भुगतान सफलतापूर्वक भेज दिया गया!", extraWorkBtn: "अतिरिक्त भुगतान माँगें",
    extraWorkTitle: "अतिरिक्त काम की नीति",
    extraWorkBody: "अगर पोस्ट किए गए काम से ज़्यादा काम करवाना है, तो काम पोस्ट करने वाले को आगे बढ़ने से पहले अतिरिक्त राशि मंज़ूर करनी होगी और देनी होगी।",
    extraWorkAmountLabel: "अतिरिक्त राशि (₹)", extraWorkReasonLabel: "कारण",
    extraWorkReasonPh: "जैसे - अतिरिक्त पाइप फिटिंग करनी पड़ी", sendRequestBtn: "अनुरोध भेजें",
    extraApprovedToast: "अतिरिक्त राशि मंज़ूर होकर जुड़ गई!", chatNav: "चैट", walletNav: "वॉलेट",
    profileNav: "प्रोफाइल", homeNav: "होम", jobsNav: "काम", typeMsgPh: "संदेश लिखें...", sendBtn: "भेजें",
    noChatsYet: "अभी कोई बातचीत नहीं", quickReplyOnWay: "मैं रास्ते में हूँ", quickReplyDone: "काम हो गया है",
    quickReplyOk: "ठीक है, धन्यवाद", walletTitle: "वॉलेट", balanceLabel: "उपलब्ध राशि",
    withdrawBtn: "बैंक में निकालें", historyTitle: "लेन-देन का इतिहास",
    escrowNote: "काम पूरा होने की पुष्टि होने तक भुगतान सुरक्षित रखा जाता है", profileTitle: "प्रोफाइल",
    editProfileBtn: "प्रोफाइल बदलें", myLanguage: "भाषा", mySkillsLabel: "मेरे काम",
    skillsHint: "वह काम चुनें जो आप कर सकते हैं", logoutBtn: "लॉग आउट", goOnlineBtn: "ऑनलाइन हों",
    goOfflineBtn: "ऑफलाइन हों", onlineStatusOn: "आप ऑनलाइन हैं और ग्राहकों को दिख रहे हैं",
    onlineStatusOff: "आप ऑफलाइन हैं", nearbyJobsTitle: "आपके पास के काम", noNearbyJobs: "अभी पास में कोई काम नहीं है",
    backBtn: "वापस", callBtn: "कॉल करें", chatBtn: "चैट करें", cancelJobBtn: "काम रद्द करें",
    rateExperienceTitle: "अपना अनुभव बताएं", rateWorkerPrompt: "Worker कैसा था?",
    rateCustomerPrompt: "ग्राहक कैसा था?", submitRatingBtn: "रेटिंग जमा करें", skipBtn: "छोड़ें",
    trackingTitle: "लाइव ट्रैकिंग", arrivingInLabel: "पहुँचने में", minutesShort: "मिनट",
    policyBannerText: "पोस्ट किए गए काम से अतिरिक्त काम के लिए मंज़ूरी और भुगतान ज़रूरी है", verifiedBadge: "सत्यापित",
    myJobsTitle: "मेरे काम", activeTab: "चालू", historyTab: "इतिहास", noActiveJobs: "अभी कोई चालू काम नहीं है",
    noHistoryJobs: "अभी तक कोई पूरा काम नहीं हुआ", guestContinue: "गेस्ट के रूप में जारी रखें",
    cat_water: "पानी पंप / प्लंबिंग", cat_electrical: "बिजली / पंखे का काम", cat_digging: "खुदाई का काम",
    cat_construction: "दीवार / निर्माण", cat_cleaning: "घर की सफाई", cat_shifting: "सामान उठाना / शिफ्टिंग",
    cat_gardening: "बागवानी", cat_painting: "पेंटिंग का काम", cat_other: "अन्य काम"
  },
  mr: {
    appName: "KaamSaathi", tagline: "काम शोधा. काम करून घ्या. सहज.",
    selectLanguageTitle: "तुमची भाषा निवडा", selectLanguageSub: "तुम्ही ही नंतर कधीही बदलू शकता",
    continueBtn: "पुढे जा", loginTitle: "स्वागत आहे", loginSub: "सुरू करण्यासाठी तुमची माहिती भरा",
    nameLabel: "तुमचे नाव", namePh: "उदा. रमेश कुमार", phoneLabel: "मोबाइल नंबर", phonePh: "10 अंकी मोबाइल नंबर",
    sendOtp: "OTP पाठवा", otpLabel: "OTP टाका", otpHint: "डेमो OTP: 1234", verifyBtn: "व्हेरिफाय करा आणि पुढे जा",
    roleTitle: "तुम्हाला काय करायचे आहे?", roleSub: "तुम्ही होम वरून कधीही बदलू शकता",
    roleCustomerTitle: "मला काम करून घ्यायचे आहे", roleCustomerDesc: "छोटे काम पोस्ट करा आणि जवळचा worker मिळवा",
    roleWorkerTitle: "मला काम करायचे आहे", roleWorkerDesc: "तुमच्या जवळचे रोजचे काम शोधा",
    homeHelloPrefix: "नमस्कार", postJobBtn: "काम पोस्ट करा", postJobSub: "तुमच्या कामासाठी worker मिळवा",
    findJobsBtn: "काम शोधा", findJobsSub: "तुमच्या जवळचे उपलब्ध काम पहा",
    recentActivity: "अलीकडील क्रियाकलाप", noRecentActivity: "इथे अजून काही नाही. वर सुरू करा!",
    postJobHeader: "काम पोस्ट करा", selectCategoryLabel: "तुम्हाला कोणते काम हवे आहे?",
    describeWorkLabel: "कामाबद्दल सांगा", describeWorkPh: "उदा. पाण्याचा पंप बिघडला आहे, दुरुस्ती हवी",
    locationLabel: "काम कुठे आहे?", useCurrentLocationBtn: "सध्याचे ठिकाण वापरा", locationPh: "पत्ता किंवा परिसर टाका",
    budgetLabel: "तुमचे बजेट (₹)", budgetPh: "उदा. 300", whenLabel: "तुम्हाला कधी हवे आहे?",
    whenNow: "आत्ता", whenSchedule: "नंतर ठरवा", addPhotoBtn: "फोटो जोडा (ऐच्छिक)",
    postJobSubmitBtn: "काम पोस्ट करा आणि Worker शोधा", searchingTitle: "तुमच्या जवळचे worker शोधले जात आहेत...",
    searchingSub: "यासाठी साधारण काही सेकंद लागतात", cancelSearchBtn: "रद्द करा",
    workerFoundTitle: "Worker सापडला!", viewAndAcceptHint: "सुरू करण्यासाठी पहा आणि कन्फर्म करा",
    jobsDoneLabel: "पूर्ण केलेली कामे", ratingLabel: "रेटिंग", distanceLabel: "दूर",
    acceptBtn: "स्वीकारा", declineBtn: "नाकारा", incomingRequestTitle: "नवीन कामाची विनंती",
    newJobNearYou: "तुमच्या जवळ एक काम वाट पाहत आहे", estPay: "अंदाजे मोबदला", secondsLeft: "सेकंद शिल्लक",
    jobDetailsLabel: "कामाचा तपशील", statusMatched: "Worker नक्की झाला", statusOnWay: "Worker येत आहे",
    statusInProgress: "काम सुरू आहे", statusAwaitingProof: "कामाच्या पुराव्याची वाट पाहत आहे",
    statusAwaitingConfirm: "तुमच्या पुष्टीची वाट पाहत आहे", statusCompleted: "काम पूर्ण झाले",
    startJobBtn: "काम सुरू करा", markOnWayBtn: "मी येत आहे", markCompleteBtn: "काम पूर्ण झाले असे सांगा",
    uploadProofTitle: "कामाचा पुरावा अपलोड करा", uploadProofSub: "पूर्ण झालेल्या कामाचा फोटो काढा",
    choosePhotoBtn: "फोटो निवडा", submitProofBtn: "सबमिट करा आणि पेमेंट मागा",
    confirmCompletionBtn: "पुष्टी करा आणि पेमेंट द्या", confirmCompletionSub: "पुष्टी करण्यापूर्वी फोटो पहा",
    paymentReleasedMsg: "पेमेंट यशस्वीरित्या पाठवले!", extraWorkBtn: "जास्तीचे पेमेंट मागा",
    extraWorkTitle: "जास्तीच्या कामाचे धोरण",
    extraWorkBody: "पोस्ट केलेल्या कामापेक्षा जास्त काम करायचे असल्यास, काम पोस्ट करणाऱ्याने पुढे जाण्यापूर्वी जास्तीची रक्कम मंजूर करून द्यावी लागेल.",
    extraWorkAmountLabel: "जास्तीची रक्कम (₹)", extraWorkReasonLabel: "कारण",
    extraWorkReasonPh: "उदा. जास्तीचे पाईप फिटिंग करावे लागले", sendRequestBtn: "विनंती पाठवा",
    extraApprovedToast: "जास्तीची रक्कम मंजूर होऊन जोडली गेली!", chatNav: "चॅट", walletNav: "वॉलेट",
    profileNav: "प्रोफाइल", homeNav: "होम", jobsNav: "कामे", typeMsgPh: "संदेश टाइप करा...", sendBtn: "पाठवा",
    noChatsYet: "अजून कोणतेही संभाषण नाही", quickReplyOnWay: "मी येत आहे", quickReplyDone: "काम झाले आहे",
    quickReplyOk: "ठीक आहे, धन्यवाद", walletTitle: "वॉलेट", balanceLabel: "उपलब्ध शिल्लक",
    withdrawBtn: "बँकेत काढा", historyTitle: "व्यवहाराचा इतिहास",
    escrowNote: "काम पूर्ण झाल्याची खात्री होईपर्यंत पेमेंट सुरक्षित ठेवले जाते", profileTitle: "प्रोफाइल",
    editProfileBtn: "प्रोफाइल बदला", myLanguage: "भाषा", mySkillsLabel: "माझी कामे",
    skillsHint: "तुम्हाला जमणारे काम निवडा", logoutBtn: "लॉग आउट", goOnlineBtn: "ऑनलाइन व्हा",
    goOfflineBtn: "ऑफलाइन व्हा", onlineStatusOn: "तुम्ही ऑनलाइन आहात आणि ग्राहकांना दिसत आहात",
    onlineStatusOff: "तुम्ही ऑफलाइन आहात", nearbyJobsTitle: "तुमच्या जवळची कामे", noNearbyJobs: "सध्या जवळ कोणतेही काम नाही",
    backBtn: "मागे", callBtn: "कॉल करा", chatBtn: "चॅट करा", cancelJobBtn: "काम रद्द करा",
    rateExperienceTitle: "तुमचा अनुभव सांगा", rateWorkerPrompt: "Worker कसा होता?",
    rateCustomerPrompt: "ग्राहक कसा होता?", submitRatingBtn: "रेटिंग सबमिट करा", skipBtn: "वगळा",
    trackingTitle: "लाइव्ह ट्रॅकिंग", arrivingInLabel: "पोहोचण्यास", minutesShort: "मिनिटे",
    policyBannerText: "पोस्ट केलेल्या कामाव्यतिरिक्त जास्तीच्या कामासाठी मंजुरी आणि पेमेंट आवश्यक आहे", verifiedBadge: "सत्यापित",
    myJobsTitle: "माझी कामे", activeTab: "सुरू", historyTab: "इतिहास", noActiveJobs: "सध्या कोणतेही सुरू काम नाही",
    noHistoryJobs: "अजून कोणतेही काम पूर्ण झालेले नाही", guestContinue: "गेस्ट म्हणून सुरू ठेवा",
    cat_water: "पाणी पंप / प्लंबिंग", cat_electrical: "वीज / पंख्याचे काम", cat_digging: "खोदकाम",
    cat_construction: "भिंत / बांधकाम", cat_cleaning: "घराची स्वच्छता", cat_shifting: "सामान उचलणे / शिफ्टिंग",
    cat_gardening: "बागकाम", cat_painting: "रंगकाम", cat_other: "इतर काम"
  },
  ta: {
    appName: "KaamSaathi", tagline: "வேலை தேடுங்கள். வேலை செய்து கொள்ளுங்கள். எளிதாக.",
    selectLanguageTitle: "உங்கள் மொழியைத் தேர்வு செய்யவும்", selectLanguageSub: "இதை எப்போது வேண்டுமானாலும் மாற்றலாம்",
    continueBtn: "தொடரவும்", loginTitle: "வரவேற்கிறோம்", loginSub: "தொடங்க உங்கள் விவரங்களை உள்ளிடவும்",
    nameLabel: "உங்கள் பெயர்", namePh: "எ.கா. ரமேஷ் குமார்", phoneLabel: "மொபைல் எண்", phonePh: "10 இலக்க மொபைல் எண்",
    sendOtp: "OTP அனுப்பவும்", otpLabel: "OTP ஐ உள்ளிடவும்", otpHint: "டெமோ OTP: 1234", verifyBtn: "சரிபார்த்து தொடரவும்",
    roleTitle: "நீங்கள் என்ன செய்ய விரும்புகிறீர்கள்?", roleSub: "இதை ஹோம் பக்கத்தில் இருந்து எப்போது வேண்டுமானாலும் மாற்றலாம்",
    roleCustomerTitle: "எனக்கு வேலை செய்ய வேண்டும்", roleCustomerDesc: "சிறிய வேலையை பதிவிட்டு அருகிலுள்ள worker-ஐ பெறுங்கள்",
    roleWorkerTitle: "நான் வேலை செய்ய விரும்புகிறேன்", roleWorkerDesc: "உங்கள் அருகில் தினசரி வேலையைக் கண்டறியவும்",
    homeHelloPrefix: "வணக்கம்", postJobBtn: "வேலை பதிவிடவும்", postJobSub: "உங்கள் வேலைக்கு worker-ஐ பெறுங்கள்",
    findJobsBtn: "வேலை தேடவும்", findJobsSub: "உங்களுக்கு அருகில் உள்ள வேலையைப் பார்க்கவும்",
    recentActivity: "சமீபத்திய செயல்பாடு", noRecentActivity: "இங்கு இன்னும் எதுவும் இல்லை. மேலே தொடங்குங்கள்!",
    postJobHeader: "வேலை பதிவிடவும்", selectCategoryLabel: "உங்களுக்கு என்ன வேலை வேண்டும்?",
    describeWorkLabel: "வேலையை விவரிக்கவும்", describeWorkPh: "எ.கா. தண்ணீர் பம்ப் வேலை செய்யவில்லை, சரிசெய்ய வேண்டும்",
    locationLabel: "வேலை எங்கே?", useCurrentLocationBtn: "தற்போதைய இடத்தைப் பயன்படுத்தவும்", locationPh: "முகவரி அல்லது பகுதியை உள்ளிடவும்",
    budgetLabel: "உங்கள் பட்ஜெட் (₹)", budgetPh: "எ.கா. 300", whenLabel: "உங்களுக்கு எப்போது வேண்டும்?",
    whenNow: "இப்போதே", whenSchedule: "பின்னர் திட்டமிடவும்", addPhotoBtn: "புகைப்படம் சேர்க்கவும் (விருப்பத்தேர்வு)",
    postJobSubmitBtn: "வேலையைப் பதிவிட்டு Worker-ஐ தேடவும்", searchingTitle: "உங்கள் அருகில் worker-கள் தேடப்படுகிறார்கள்...",
    searchingSub: "இதற்கு பொதுவாக சில வினாடிகள் ஆகும்", cancelSearchBtn: "ரத்து செய்",
    workerFoundTitle: "Worker கிடைத்தார்!", viewAndAcceptHint: "தொடங்க பார்த்து உறுதிப்படுத்தவும்",
    jobsDoneLabel: "முடிக்கப்பட்ட வேலைகள்", ratingLabel: "மதிப்பீடு", distanceLabel: "தொலைவில்",
    acceptBtn: "ஏற்கவும்", declineBtn: "நிராகரிக்கவும்", incomingRequestTitle: "புதிய வேலை கோரிக்கை",
    newJobNearYou: "உங்களுக்கு அருகில் ஒரு வேலை காத்திருக்கிறது", estPay: "மதிப்பிடப்பட்ட ஊதியம்", secondsLeft: "வினாடிகள் மீதம்",
    jobDetailsLabel: "வேலை விவரங்கள்", statusMatched: "Worker நியமிக்கப்பட்டார்", statusOnWay: "Worker வழியில் உள்ளார்",
    statusInProgress: "வேலை நடந்து கொண்டிருக்கிறது", statusAwaitingProof: "வேலை ஆதாரத்திற்காக காத்திருக்கிறது",
    statusAwaitingConfirm: "உங்கள் உறுதிப்படுத்தலுக்காக காத்திருக்கிறது", statusCompleted: "வேலை முடிந்தது",
    startJobBtn: "வேலையைத் தொடங்கவும்", markOnWayBtn: "நான் வழியில் இருக்கிறேன்", markCompleteBtn: "வேலை முடிந்தது எனக் குறிக்கவும்",
    uploadProofTitle: "வேலை ஆதாரத்தைப் பதிவேற்றவும்", uploadProofSub: "முடிக்கப்பட்ட வேலையின் புகைப்படம் எடுக்கவும்",
    choosePhotoBtn: "புகைப்படத்தைத் தேர்வு செய்யவும்", submitProofBtn: "சமர்ப்பித்து பணம் கோரவும்",
    confirmCompletionBtn: "உறுதிப்படுத்தி பணம் வழங்கவும்", confirmCompletionSub: "உறுதிப்படுத்தும் முன் புகைப்படத்தைப் பார்க்கவும்",
    paymentReleasedMsg: "பணம் வெற்றிகரமாக அனுப்பப்பட்டது!", extraWorkBtn: "கூடுதல் பணம் கோரவும்",
    extraWorkTitle: "கூடுதல் வேலை கொள்கை",
    extraWorkBody: "பதிவிடப்பட்ட வேலையை விட கூடுதல் வேலை தேவைப்பட்டால், தொடர்வதற்கு முன் வேலையை பதிவிட்டவர் கூடுதல் தொகையை அங்கீகரித்து செலுத்த வேண்டும்.",
    extraWorkAmountLabel: "கூடுதல் தொகை (₹)", extraWorkReasonLabel: "காரணம்",
    extraWorkReasonPh: "எ.கா. கூடுதல் பைப் பொருத்த வேண்டியிருந்தது", sendRequestBtn: "கோரிக்கையை அனுப்பவும்",
    extraApprovedToast: "கூடுதல் தொகை அங்கீகரிக்கப்பட்டு சேர்க்கப்பட்டது!", chatNav: "அரட்டை", walletNav: "வாலெட்",
    profileNav: "சுயவிவரம்", homeNav: "முகப்பு", jobsNav: "வேலைகள்", typeMsgPh: "செய்தியை தட்டச்சு செய்யவும்...", sendBtn: "அனுப்பு",
    noChatsYet: "இன்னும் உரையாடல்கள் இல்லை", quickReplyOnWay: "நான் வழியில் இருக்கிறேன்", quickReplyDone: "வேலை முடிந்தது",
    quickReplyOk: "சரி, நன்றி", walletTitle: "வாலெட்", balanceLabel: "கிடைக்கும் இருப்பு",
    withdrawBtn: "வங்கிக்கு எடுக்கவும்", historyTitle: "பரிவர்த்தனை வரலாறு",
    escrowNote: "வேலை முடிந்தது உறுதி செய்யப்படும் வரை பணம் பாதுகாப்பாக வைக்கப்படும்", profileTitle: "சுயவிவரம்",
    editProfileBtn: "சுயவிவரத்தைத் திருத்தவும்", myLanguage: "மொழி", mySkillsLabel: "எனது திறன்கள்",
    skillsHint: "நீங்கள் செய்யக்கூடிய வேலையைத் தேர்வு செய்யவும்", logoutBtn: "வெளியேறு", goOnlineBtn: "ஆன்லைனில் வாருங்கள்",
    goOfflineBtn: "ஆஃப்லைனில் செல்லவும்", onlineStatusOn: "நீங்கள் ஆன்லைனில் இருக்கிறீர்கள், வாடிக்கையாளர்களுக்குத் தெரியும்",
    onlineStatusOff: "நீங்கள் ஆஃப்லைனில் இருக்கிறீர்கள்", nearbyJobsTitle: "உங்களுக்கு அருகிலுள்ள வேலைகள்", noNearbyJobs: "இப்போது அருகில் வேலை இல்லை",
    backBtn: "பின்செல்", callBtn: "அழைக்கவும்", chatBtn: "அரட்டை", cancelJobBtn: "வேலையை ரத்து செய்",
    rateExperienceTitle: "உங்கள் அனுபவத்தை மதிப்பிடவும்", rateWorkerPrompt: "Worker எப்படி இருந்தார்?",
    rateCustomerPrompt: "வாடிக்கையாளர் எப்படி இருந்தார்?", submitRatingBtn: "மதிப்பீட்டைச் சமர்ப்பிக்கவும்", skipBtn: "தவிர்",
    trackingTitle: "நேரடி கண்காணிப்பு", arrivingInLabel: "வந்து சேர", minutesShort: "நிமிடம்",
    policyBannerText: "பதிவிட்ட வேலையை விட கூடுதல் வேலைக்கு அனுமதி & கூடுதல் பணம் தேவை", verifiedBadge: "சரிபார்க்கப்பட்டது",
    myJobsTitle: "எனது வேலைகள்", activeTab: "நடப்பு", historyTab: "வரலாறு", noActiveJobs: "தற்போது நடப்பு வேலைகள் இல்லை",
    noHistoryJobs: "இன்னும் முடிக்கப்பட்ட வேலைகள் இல்லை", guestContinue: "விருந்தினராக தொடரவும்",
    cat_water: "தண்ணீர் பம்ப் / பிளம்பிங்", cat_electrical: "மின்சாரம் / மின்விசிறி வேலை", cat_digging: "தோண்டும் வேலை",
    cat_construction: "சுவர் / கட்டுமானம்", cat_cleaning: "வீடு சுத்தம்", cat_shifting: "சுமை தூக்குதல் / இடமாற்றம்",
    cat_gardening: "தோட்டவேலை", cat_painting: "பெயிண்டிங் வேலை", cat_other: "மற்ற வேலை"
  },
  te: {
    appName: "KaamSaathi", tagline: "పని వెతకండి. పని చేయించుకోండి. సులభంగా.",
    selectLanguageTitle: "మీ భాషను ఎంచుకోండి", selectLanguageSub: "దీన్ని మీరు ఎప్పుడైనా మార్చుకోవచ్చు",
    continueBtn: "కొనసాగించండి", loginTitle: "స్వాగతం", loginSub: "ప్రారంభించడానికి మీ వివరాలు నమోదు చేయండి",
    nameLabel: "మీ పేరు", namePh: "ఉదా. రమేష్ కుమార్", phoneLabel: "మొబైల్ నంబర్", phonePh: "10 అంకెల మొబైల్ నంబర్",
    sendOtp: "OTP పంపండి", otpLabel: "OTP నమోదు చేయండి", otpHint: "డెమో OTP: 1234", verifyBtn: "ధృవీకరించి కొనసాగించండి",
    roleTitle: "మీరు ఏమి చేయాలనుకుంటున్నారు?", roleSub: "దీన్ని హోమ్ నుండి ఎప్పుడైనా మార్చుకోవచ్చు",
    roleCustomerTitle: "నాకు పని చేయించుకోవాలి", roleCustomerDesc: "చిన్న పని పోస్ట్ చేసి దగ్గరలోని worker-ని పొందండి",
    roleWorkerTitle: "నేను పని చేయాలనుకుంటున్నాను", roleWorkerDesc: "మీ దగ్గర రోజువారీ పనిని కనుగొనండి",
    homeHelloPrefix: "నమస్కారం", postJobBtn: "పని పోస్ట్ చేయండి", postJobSub: "మీ పని కోసం worker-ని పొందండి",
    findJobsBtn: "పని వెతకండి", findJobsSub: "మీ దగ్గర అందుబాటులో ఉన్న పనిని చూడండి",
    recentActivity: "ఇటీవలి కార్యకలాపం", noRecentActivity: "ఇక్కడ ఇంకా ఏమీ లేదు. పైన ప్రారంభించండి!",
    postJobHeader: "పని పోస్ట్ చేయండి", selectCategoryLabel: "మీకు ఏ పని కావాలి?",
    describeWorkLabel: "పని గురించి వివరించండి", describeWorkPh: "ఉదా. వాటర్ పంప్ పనిచేయట్లేదు, రిపేర్ చేయించాలి",
    locationLabel: "పని ఎక్కడ ఉంది?", useCurrentLocationBtn: "ప్రస్తుత స్థానాన్ని ఉపయోగించండి", locationPh: "చిరునామా లేదా ప్రాంతం నమోదు చేయండి",
    budgetLabel: "మీ బడ్జెట్ (₹)", budgetPh: "ఉదా. 300", whenLabel: "మీకు ఎప్పుడు కావాలి?",
    whenNow: "ఇప్పుడే", whenSchedule: "తర్వాత షెడ్యూల్ చేయండి", addPhotoBtn: "ఫోటో జోడించండి (ఐచ్ఛికం)",
    postJobSubmitBtn: "పని పోస్ట్ చేసి Worker-ని వెతకండి", searchingTitle: "మీ దగ్గర worker-లు వెతకబడుతున్నారు...",
    searchingSub: "దీనికి సాధారణంగా కొన్ని సెకన్లు పడుతుంది", cancelSearchBtn: "రద్దు చేయండి",
    workerFoundTitle: "Worker దొరికారు!", viewAndAcceptHint: "ప్రారంభించడానికి చూసి నిర్ధారించండి",
    jobsDoneLabel: "పూర్తి చేసిన పనులు", ratingLabel: "రేటింగ్", distanceLabel: "దూరం",
    acceptBtn: "అంగీకరించండి", declineBtn: "తిరస్కరించండి", incomingRequestTitle: "కొత్త పని అభ్యర్థన",
    newJobNearYou: "మీ దగ్గర ఒక పని వేచి ఉంది", estPay: "అంచనా వేతనం", secondsLeft: "సెకన్లు మిగిలాయి",
    jobDetailsLabel: "పని వివరాలు", statusMatched: "Worker కేటాయించబడ్డారు", statusOnWay: "Worker దారిలో ఉన్నారు",
    statusInProgress: "పని జరుగుతోంది", statusAwaitingProof: "పని రుజువు కోసం వేచి ఉంది",
    statusAwaitingConfirm: "మీ నిర్ధారణ కోసం వేచి ఉంది", statusCompleted: "పని పూర్తయింది",
    startJobBtn: "పని ప్రారంభించండి", markOnWayBtn: "నేను దారిలో ఉన్నాను", markCompleteBtn: "పని పూర్తయిందని గుర్తించండి",
    uploadProofTitle: "పని రుజువును అప్‌లోడ్ చేయండి", uploadProofSub: "పూర్తయిన పని ఫోటో తీయండి",
    choosePhotoBtn: "ఫోటో ఎంచుకోండి", submitProofBtn: "సమర్పించి చెల్లింపు కోరండి",
    confirmCompletionBtn: "నిర్ధారించి చెల్లింపు విడుదల చేయండి", confirmCompletionSub: "నిర్ధారించే ముందు ఫోటో చూడండి",
    paymentReleasedMsg: "చెల్లింపు విజయవంతంగా పంపబడింది!", extraWorkBtn: "అదనపు చెల్లింపు కోరండి",
    extraWorkTitle: "అదనపు పని విధానం",
    extraWorkBody: "పోస్ట్ చేసిన పని కంటే ఎక్కువ పని అవసరమైతే, కొనసాగించే ముందు పని పోస్ట్ చేసిన వ్యక్తి అదనపు మొత్తాన్ని ఆమోదించి చెల్లించాలి.",
    extraWorkAmountLabel: "అదనపు మొత్తం (₹)", extraWorkReasonLabel: "కారణం",
    extraWorkReasonPh: "ఉదా. అదనపు పైప్ ఫిట్టింగ్ చేయాల్సి వచ్చింది", sendRequestBtn: "అభ్యర్థన పంపండి",
    extraApprovedToast: "అదనపు మొత్తం ఆమోదించబడి జోడించబడింది!", chatNav: "చాట్", walletNav: "వాలెట్",
    profileNav: "ప్రొఫైల్", homeNav: "హోమ్", jobsNav: "పనులు", typeMsgPh: "సందేశం టైప్ చేయండి...", sendBtn: "పంపండి",
    noChatsYet: "ఇంకా సంభాషణలు లేవు", quickReplyOnWay: "నేను దారిలో ఉన్నాను", quickReplyDone: "పని పూర్తయింది",
    quickReplyOk: "సరే, ధన్యవాదాలు", walletTitle: "వాలెట్", balanceLabel: "అందుబాటులో ఉన్న బ్యాలెన్స్",
    withdrawBtn: "బ్యాంకుకు విత్‌డ్రా చేయండి", historyTitle: "లావాదేవీల చరిత్ర",
    escrowNote: "పని పూర్తయినట్లు నిర్ధారించే వరకు చెల్లింపు సురక్షితంగా ఉంచబడుతుంది", profileTitle: "ప్రొఫైల్",
    editProfileBtn: "ప్రొఫైల్ సవరించండి", myLanguage: "భాష", mySkillsLabel: "నా నైపుణ్యాలు",
    skillsHint: "మీరు చేయగల పనిని ఎంచుకోండి", logoutBtn: "లాగ్ అవుట్", goOnlineBtn: "ఆన్‌లైన్‌లోకి వెళ్ళండి",
    goOfflineBtn: "ఆఫ్‌లైన్‌లోకి వెళ్ళండి", onlineStatusOn: "మీరు ఆన్‌లైన్‌లో ఉన్నారు, కస్టమర్లకు కనిపిస్తున్నారు",
    onlineStatusOff: "మీరు ఆఫ్‌లైన్‌లో ఉన్నారు", nearbyJobsTitle: "మీ దగ్గర ఉన్న పనులు", noNearbyJobs: "ప్రస్తుతం దగ్గర్లో పనులు లేవు",
    backBtn: "వెనక్కి", callBtn: "కాల్ చేయండి", chatBtn: "చాట్ చేయండి", cancelJobBtn: "పనిని రద్దు చేయండి",
    rateExperienceTitle: "మీ అనుభవాన్ని రేట్ చేయండి", rateWorkerPrompt: "Worker ఎలా ఉన్నారు?",
    rateCustomerPrompt: "కస్టమర్ ఎలా ఉన్నారు?", submitRatingBtn: "రేటింగ్ సమర్పించండి", skipBtn: "దాటవేయండి",
    trackingTitle: "లైవ్ ట్రాకింగ్", arrivingInLabel: "చేరుకోవడానికి", minutesShort: "నిమి",
    policyBannerText: "పోస్ట్ చేసిన పని కంటే అదనపు పనికి ఆమోదం & అదనపు చెల్లింపు అవసరం", verifiedBadge: "ధృవీకరించబడింది",
    myJobsTitle: "నా పనులు", activeTab: "యాక్టివ్", historyTab: "చరిత్ర", noActiveJobs: "ప్రస్తుతం యాక్టివ్ పనులు లేవు",
    noHistoryJobs: "ఇంకా పూర్తయిన పనులు లేవు", guestContinue: "గెస్ట్‌గా కొనసాగండి",
    cat_water: "వాటర్ పంప్ / ప్లంబింగ్", cat_electrical: "ఎలక్ట్రికల్ / ఫ్యాన్ పని", cat_digging: "తవ్వకం పని",
    cat_construction: "గోడ / నిర్మాణం", cat_cleaning: "ఇంటి శుభ్రత", cat_shifting: "లోడింగ్ / షిఫ్టింగ్",
    cat_gardening: "తోటపని", cat_painting: "పెయింటింగ్ పని", cat_other: "ఇతర పని"
  },
  bn: {
    appName: "KaamSaathi", tagline: "কাজ খুঁজুন। কাজ করিয়ে নিন। সহজে।",
    selectLanguageTitle: "আপনার ভাষা বেছে নিন", selectLanguageSub: "আপনি এটি যেকোনো সময় পরিবর্তন করতে পারেন",
    continueBtn: "এগিয়ে যান", loginTitle: "স্বাগতম", loginSub: "শুরু করতে আপনার তথ্য দিন",
    nameLabel: "আপনার নাম", namePh: "যেমন রমেশ কুমার", phoneLabel: "মোবাইল নম্বর", phonePh: "১০ সংখ্যার মোবাইল নম্বর",
    sendOtp: "OTP পাঠান", otpLabel: "OTP লিখুন", otpHint: "ডেমো OTP: 1234", verifyBtn: "যাচাই করে এগিয়ে যান",
    roleTitle: "আপনি কী করতে চান?", roleSub: "হোম থেকে আপনি যেকোনো সময় পরিবর্তন করতে পারেন",
    roleCustomerTitle: "আমার কাজ করিয়ে নিতে হবে", roleCustomerDesc: "ছোট কাজ পোস্ট করুন এবং কাছের worker পান",
    roleWorkerTitle: "আমি কাজ করতে চাই", roleWorkerDesc: "আপনার কাছাকাছি দৈনিক কাজ খুঁজুন",
    homeHelloPrefix: "নমস্কার", postJobBtn: "কাজ পোস্ট করুন", postJobSub: "আপনার কাজের জন্য worker পান",
    findJobsBtn: "কাজ খুঁজুন", findJobsSub: "আপনার কাছাকাছি উপলব্ধ কাজ দেখুন",
    recentActivity: "সাম্প্রতিক কার্যকলাপ", noRecentActivity: "এখানে এখনও কিছু নেই। উপরে শুরু করুন!",
    postJobHeader: "কাজ পোস্ট করুন", selectCategoryLabel: "আপনার কী কাজ দরকার?",
    describeWorkLabel: "কাজের বিবরণ দিন", describeWorkPh: "যেমন জলের পাম্প খারাপ হয়ে গেছে, মেরামত দরকার",
    locationLabel: "কাজ কোথায়?", useCurrentLocationBtn: "বর্তমান অবস্থান ব্যবহার করুন", locationPh: "ঠিকানা বা এলাকা লিখুন",
    budgetLabel: "আপনার বাজেট (₹)", budgetPh: "যেমন ৩০০", whenLabel: "আপনার কখন দরকার?",
    whenNow: "এখনই", whenSchedule: "পরে নির্ধারণ করুন", addPhotoBtn: "ছবি যোগ করুন (ঐচ্ছিক)",
    postJobSubmitBtn: "কাজ পোস্ট করুন ও Worker খুঁজুন", searchingTitle: "আপনার কাছাকাছি worker খোঁজা হচ্ছে...",
    searchingSub: "এটি সাধারণত কয়েক সেকেন্ড সময় নেয়", cancelSearchBtn: "বাতিল করুন",
    workerFoundTitle: "Worker পাওয়া গেছে!", viewAndAcceptHint: "শুরু করতে দেখুন ও নিশ্চিত করুন",
    jobsDoneLabel: "সম্পন্ন কাজ", ratingLabel: "রেটিং", distanceLabel: "দূরে",
    acceptBtn: "গ্রহণ করুন", declineBtn: "প্রত্যাখ্যান করুন", incomingRequestTitle: "নতুন কাজের অনুরোধ",
    newJobNearYou: "আপনার কাছাকাছি একটি কাজ অপেক্ষা করছে", estPay: "আনুমানিক পারিশ্রমিক", secondsLeft: "সেকেন্ড বাকি",
    jobDetailsLabel: "কাজের বিবরণ", statusMatched: "Worker নির্ধারিত হয়েছে", statusOnWay: "Worker আসছেন",
    statusInProgress: "কাজ চলছে", statusAwaitingProof: "কাজের প্রমাণের অপেক্ষায়",
    statusAwaitingConfirm: "আপনার নিশ্চিতকরণের অপেক্ষায়", statusCompleted: "কাজ সম্পন্ন হয়েছে",
    startJobBtn: "কাজ শুরু করুন", markOnWayBtn: "আমি আসছি", markCompleteBtn: "কাজ সম্পন্ন হয়েছে বলে চিহ্নিত করুন",
    uploadProofTitle: "কাজের প্রমাণ আপলোড করুন", uploadProofSub: "সম্পন্ন কাজের ছবি তুলুন",
    choosePhotoBtn: "ছবি বেছে নিন", submitProofBtn: "জমা দিন ও পেমেন্ট চান",
    confirmCompletionBtn: "নিশ্চিত করুন ও পেমেন্ট দিন", confirmCompletionSub: "নিশ্চিত করার আগে ছবি দেখুন",
    paymentReleasedMsg: "পেমেন্ট সফলভাবে পাঠানো হয়েছে!", extraWorkBtn: "অতিরিক্ত পেমেন্ট চান",
    extraWorkTitle: "অতিরিক্ত কাজের নীতি",
    extraWorkBody: "পোস্ট করা কাজের চেয়ে বেশি কাজ দরকার হলে, এগিয়ে যাওয়ার আগে যিনি কাজ পোস্ট করেছেন তাকে অতিরিক্ত পরিমাণ অনুমোদন করে দিতে হবে।",
    extraWorkAmountLabel: "অতিরিক্ত পরিমাণ (₹)", extraWorkReasonLabel: "কারণ",
    extraWorkReasonPh: "যেমন অতিরিক্ত পাইপ ফিটিং দরকার হয়েছিল", sendRequestBtn: "অনুরোধ পাঠান",
    extraApprovedToast: "অতিরিক্ত পরিমাণ অনুমোদিত হয়ে যোগ হয়েছে!", chatNav: "চ্যাট", walletNav: "ওয়ালেট",
    profileNav: "প্রোফাইল", homeNav: "হোম", jobsNav: "কাজ", typeMsgPh: "বার্তা লিখুন...", sendBtn: "পাঠান",
    noChatsYet: "এখনও কোনো কথোপকথন নেই", quickReplyOnWay: "আমি আসছি", quickReplyDone: "কাজ হয়ে গেছে",
    quickReplyOk: "ঠিক আছে, ধন্যবাদ", walletTitle: "ওয়ালেট", balanceLabel: "উপলব্ধ ব্যালেন্স",
    withdrawBtn: "ব্যাংকে তুলুন", historyTitle: "লেনদেনের ইতিহাস",
    escrowNote: "কাজ সম্পন্ন নিশ্চিত না হওয়া পর্যন্ত পেমেন্ট নিরাপদে রাখা হয়", profileTitle: "প্রোফাইল",
    editProfileBtn: "প্রোফাইল সম্পাদনা করুন", myLanguage: "ভাষা", mySkillsLabel: "আমার দক্ষতা",
    skillsHint: "আপনি যে কাজ করতে পারেন তা বেছে নিন", logoutBtn: "লগ আউট", goOnlineBtn: "অনলাইনে যান",
    goOfflineBtn: "অফলাইনে যান", onlineStatusOn: "আপনি অনলাইনে আছেন এবং গ্রাহকদের কাছে দৃশ্যমান",
    onlineStatusOff: "আপনি অফলাইনে আছেন", nearbyJobsTitle: "আপনার কাছাকাছি কাজ", noNearbyJobs: "এখন কাছাকাছি কোনো কাজ নেই",
    backBtn: "পেছনে", callBtn: "কল করুন", chatBtn: "চ্যাট করুন", cancelJobBtn: "কাজ বাতিল করুন",
    rateExperienceTitle: "আপনার অভিজ্ঞতা রেট করুন", rateWorkerPrompt: "Worker কেমন ছিলেন?",
    rateCustomerPrompt: "গ্রাহক কেমন ছিলেন?", submitRatingBtn: "রেটিং জমা দিন", skipBtn: "এড়িয়ে যান",
    trackingTitle: "লাইভ ট্র্যাকিং", arrivingInLabel: "পৌঁছাতে", minutesShort: "মিনিট",
    policyBannerText: "পোস্ট করা কাজের চেয়ে অতিরিক্ত কাজের জন্য অনুমোদন ও অতিরিক্ত পেমেন্ট প্রয়োজন", verifiedBadge: "যাচাইকৃত",
    myJobsTitle: "আমার কাজ", activeTab: "চলমান", historyTab: "ইতিহাস", noActiveJobs: "এখন কোনো চলমান কাজ নেই",
    noHistoryJobs: "এখনও কোনো সম্পন্ন কাজ নেই", guestContinue: "গেস্ট হিসেবে চালিয়ে যান",
    cat_water: "জলের পাম্প / প্লাম্বিং", cat_electrical: "বিদ্যুৎ / পাখার কাজ", cat_digging: "খোঁড়ার কাজ",
    cat_construction: "দেয়াল / নির্মাণ", cat_cleaning: "ঘর পরিষ্কার", cat_shifting: "মালামাল তোলা / শিফটিং",
    cat_gardening: "বাগান করা", cat_painting: "রঙের কাজ", cat_other: "অন্যান্য কাজ"
  }
};

const CATEGORIES = [
  { key: "cat_water", emoji: "💧" },
  { key: "cat_electrical", emoji: "🔌" },
  { key: "cat_digging", emoji: "⛏️" },
  { key: "cat_construction", emoji: "🧱" },
  { key: "cat_cleaning", emoji: "🧹" },
  { key: "cat_shifting", emoji: "🚚" },
  { key: "cat_gardening", emoji: "🌳" },
  { key: "cat_painting", emoji: "🎨" },
  { key: "cat_other", emoji: "➕" }
];

const SEED_JOBS = [
  { id: "s1", catKey: "cat_water", emoji: "💧", desc: "Water motor not pumping, needs check & repair", area: "Shastri Nagar", distance: "1.2 km", budget: 350, posterName: "Priya S." },
  { id: "s2", catKey: "cat_electrical", emoji: "🔌", desc: "Ceiling fan installation in two rooms", area: "Gandhi Chowk", distance: "0.8 km", budget: 250, posterName: "Anita K." },
  { id: "s3", catKey: "cat_digging", emoji: "⛏️", desc: "Small pit digging for water tank base", area: "Nehru Colony", distance: "2.1 km", budget: 600, posterName: "Rajesh M." },
  { id: "s4", catKey: "cat_construction", emoji: "🧱", desc: "Boundary wall repair, 10 feet section", area: "Station Road", distance: "1.5 km", budget: 900, posterName: "Sunita P." },
  { id: "s5", catKey: "cat_cleaning", emoji: "🧹", desc: "Deep cleaning of 2BHK house before festival", area: "Market Area", distance: "0.5 km", budget: 400, posterName: "Deepak J." },
  { id: "s6", catKey: "cat_shifting", emoji: "🚚", desc: "Help loading furniture into a tempo", area: "Bus Stand Road", distance: "1.8 km", budget: 500, posterName: "Meena R." }
];

const WORKER_NAMES = ["Suresh Pawar", "Mahesh Yadav", "Ravi Shinde", "Anil Kumar", "Vijay More", "Prakash Jadhav", "Sandeep Patil", "Ramesh Gaikwad"];
const rand = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const pick = (arr) => arr[rand(0, arr.length - 1)];
const uid = () => Math.random().toString(36).slice(2, 10);

/* ============================================================
   STYLE (CSS variables — works regardless of Tailwind JIT)
   ============================================================ */
const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap');
    .ks-root {
      --c-bg:#FAF6EE; --c-surface:#FFFFFF; --c-ink:#232323; --c-ink-soft:#736B5E;
      --c-primary:#1B4D6B; --c-primary-dark:#0F3346; --c-primary-light:#E3ECEF;
      --c-accent:#E8941A; --c-accent-dark:#C97A0F; --c-accent-light:#FCEDD7;
      --c-success:#3F8753; --c-success-light:#E6F3E9;
      --c-danger:#C1492D; --c-danger-light:#FBEAE4;
      --c-border:#E9E1D2;
      font-family: 'Inter', -apple-system, 'Segoe UI', Roboto, 'Noto Sans', 'Noto Sans Devanagari', 'Noto Sans Tamil', 'Noto Sans Telugu', 'Noto Sans Bengali', sans-serif;
      background: var(--c-bg);
      color: var(--c-ink);
      min-height: 100%;
    }
    .ks-display { font-family: 'Poppins', 'Inter', sans-serif; }
    .ks-outer { min-height: 100vh; display:flex; justify-content:center; padding: 0; background:
      radial-gradient(circle at 15% 10%, rgba(232,148,26,0.10), transparent 40%),
      radial-gradient(circle at 85% 90%, rgba(27,77,107,0.10), transparent 40%), var(--c-bg); }
    .ks-shell { width:100%; max-width:430px; min-height:100vh; background: var(--c-bg); position:relative; display:flex; flex-direction:column; box-shadow: 0 0 0 1px var(--c-border); }
    @media (min-width:480px){ .ks-shell{ min-height:760px; max-height:900px; margin:20px 0; border-radius:32px; overflow:hidden; box-shadow: 0 30px 60px -20px rgba(27,77,107,0.35), 0 0 0 8px #1B1410; } }
    .ks-scroll { flex:1; overflow-y:auto; -ms-overflow-style:none; scrollbar-width:none; }
    .ks-scroll::-webkit-scrollbar{ display:none; }
    .ks-card { background: var(--c-surface); border:1px solid var(--c-border); border-radius:18px; }
    .ks-btn { display:flex; align-items:center; justify-content:center; gap:8px; font-weight:700; border-radius:14px; padding:14px 18px; font-size:15px; border:none; cursor:pointer; transition: transform .12s ease, opacity .12s ease; }
    .ks-btn:active{ transform: scale(0.97); }
    .ks-btn:disabled{ opacity:0.45; cursor:not-allowed; }
    .ks-btn-primary{ background: var(--c-primary); color:#fff; }
    .ks-btn-accent{ background: var(--c-accent); color:#fff; }
    .ks-btn-success{ background: var(--c-success); color:#fff; }
    .ks-btn-danger{ background: var(--c-danger); color:#fff; }
    .ks-btn-outline{ background: var(--c-surface); color: var(--c-primary); border:1.5px solid var(--c-primary); }
    .ks-btn-ghost{ background: transparent; color: var(--c-ink-soft); }
    .ks-input { width:100%; border:1.5px solid var(--c-border); border-radius:14px; padding:13px 14px; font-size:15px; background:#fff; color:var(--c-ink); outline:none; }
    .ks-input:focus{ border-color: var(--c-primary); }
    .ks-chip { display:flex; align-items:center; gap:6px; padding:9px 14px; border-radius:999px; border:1.5px solid var(--c-border); background:#fff; font-size:13px; font-weight:600; color:var(--c-ink-soft); cursor:pointer; }
    .ks-chip-active{ background: var(--c-primary); border-color: var(--c-primary); color:#fff; }
    .ks-badge { display:inline-flex; align-items:center; gap:5px; font-size:12px; font-weight:700; padding:5px 11px; border-radius:999px; }
    .ks-bottomnav { display:flex; border-top:1px solid var(--c-border); background:#fff; padding:6px 4px calc(env(safe-area-inset-bottom,0px) + 6px); }
    .ks-navitem { flex:1; display:flex; flex-direction:column; align-items:center; gap:3px; padding:7px 2px; color:#A39C8C; font-size:11px; font-weight:600; border:none; background:none; cursor:pointer; }
    .ks-navitem.active{ color: var(--c-primary); }
    .ks-topbar { display:flex; align-items:center; gap:10px; padding:16px 18px; background:#fff; border-bottom:1px solid var(--c-border); }
    .ks-cat-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:10px; }
    .ks-cat-card { display:flex; flex-direction:column; align-items:center; gap:6px; padding:14px 6px; border-radius:16px; border:1.5px solid var(--c-border); background:#fff; cursor:pointer; text-align:center; }
    .ks-cat-card.active{ border-color: var(--c-accent); background: var(--c-accent-light); }
    .ks-radar-wrap{ position:relative; width:160px; height:160px; display:flex; align-items:center; justify-content:center; }
    .ks-radar-ring{ position:absolute; width:100%; height:100%; border-radius:50%; border:2px solid var(--c-primary); opacity:0; animation: ksRadar 2.2s ease-out infinite; }
    .ks-radar-ring:nth-child(2){ animation-delay:0.7s; }
    .ks-radar-ring:nth-child(3){ animation-delay:1.4s; }
    @keyframes ksRadar{ 0%{ transform:scale(0.4); opacity:0.55; } 100%{ transform:scale(1); opacity:0; } }
    .ks-pulse-dot{ position:absolute; inset:0; border-radius:50%; background: var(--c-primary); opacity:0.12; animation: ksPulseDot 2s ease-in-out infinite; }
    @keyframes ksPulseDot{ 0%,100%{ transform:scale(0.85);} 50%{ transform:scale(1);} }
    .ks-map { position:relative; height:120px; border-radius:16px; overflow:hidden; background: linear-gradient(135deg,#EAF1EC 0%,#F4F1E6 100%); border:1px solid var(--c-border); }
    .ks-map-grid{ position:absolute; inset:0; background-image: linear-gradient(rgba(27,77,107,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(27,77,107,0.06) 1px, transparent 1px); background-size:18px 18px; }
    .ks-map-path{ position:absolute; left:14%; right:14%; top:50%; height:2px; background-image:linear-gradient(to right, #A9C3CF 50%, transparent 0%); background-size:10px 2px; background-repeat:repeat-x; }
    .ks-map-dot{ position:absolute; top:50%; width:14px; height:14px; margin-top:-7px; margin-left:-7px; border-radius:50%; background: var(--c-accent); box-shadow:0 0 0 5px rgba(232,148,26,0.25); animation: ksDotMove 4s ease-in-out infinite alternate; }
    @keyframes ksDotMove{ 0%{ left:16%; } 100%{ left:82%; } }
    .ks-ring-svg{ transform: rotate(-90deg); }
    .ks-toast{ position:absolute; left:50%; bottom:90px; transform:translateX(-50%); background: var(--c-ink); color:#fff; padding:11px 18px; border-radius:999px; font-size:13px; font-weight:600; box-shadow:0 8px 24px rgba(0,0,0,0.25); z-index:80; display:flex; align-items:center; gap:8px; white-space:nowrap; }
    .ks-overlay{ position:absolute; inset:0; background:rgba(20,16,10,0.55); display:flex; align-items:flex-end; z-index:70; }
    .ks-sheet{ width:100%; background:#fff; border-radius:24px 24px 0 0; padding:22px 18px calc(env(safe-area-inset-bottom,0px) + 18px); max-height:88%; overflow-y:auto; }
    .ks-star{ cursor:pointer; }
    .ks-msg-row{ display:flex; margin-bottom:10px; }
    .ks-msg-bubble{ max-width:75%; padding:10px 14px; border-radius:16px; font-size:14px; line-height:1.4; }
    .ks-skel{ animation: ksFade .25s ease; }
    @keyframes ksFade{ from{opacity:0; transform:translateY(6px);} to{opacity:1; transform:translateY(0);} }
  `}</style>
);

/* ============================================================
   SMALL REUSABLE COMPONENTS
   ============================================================ */
function TopBar({ title, onBack, right }) {
  return (
    <div className="ks-topbar">
      {onBack ? (
        <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer", padding: 4, marginLeft: -4 }}>
          <ArrowLeft size={22} color="var(--c-ink)" />
        </button>
      ) : <div style={{ width: 22 }} />}
      <div style={{ flex: 1, fontWeight: 700, fontSize: 17 }} className="ks-display">{title}</div>
      {right || <div style={{ width: 22 }} />}
    </div>
  );
}

function Toast({ text }) {
  if (!text) return null;
  return (
    <div className="ks-toast ks-skel">
      <CheckCircle size={16} />
      <span>{text}</span>
    </div>
  );
}

function StatusPill({ status, t, viewerRole }) {
  const map = {
    matched: { key: "statusMatched", bg: "var(--c-accent-light)", fg: "var(--c-accent-dark)" },
    on_way: { key: "statusOnWay", bg: "var(--c-primary-light)", fg: "var(--c-primary-dark)" },
    in_progress: { key: "statusInProgress", bg: "var(--c-primary-light)", fg: "var(--c-primary-dark)" },
    awaiting_confirm: {
      key: viewerRole === "worker" ? "statusAwaitingProof" : "statusAwaitingConfirm",
      bg: "var(--c-accent-light)", fg: "var(--c-accent-dark)"
    },
    completed: { key: "statusCompleted", bg: "var(--c-success-light)", fg: "var(--c-success)" }
  };
  const m = map[status] || map.matched;
  return <span className="ks-badge" style={{ background: m.bg, color: m.fg }}>{t(m.key)}</span>;
}

function Stars({ value, onChange, size = 28 }) {
  return (
    <div style={{ display: "flex", gap: 6, justifyContent: "center" }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={size}
          className="ks-star"
          onClick={() => onChange && onChange(n)}
          fill={n <= value ? "var(--c-accent)" : "none"}
          color={n <= value ? "var(--c-accent)" : "#D8D1C2"}
        />
      ))}
    </div>
  );
}

function LiveMap({ t, etaMin }) {
  return (
    <div className="ks-card" style={{ padding: 14 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontWeight: 700, fontSize: 13, color: "var(--c-ink-soft)" }}>
          <Navigation size={15} color="var(--c-primary)" /> {t("trackingTitle")}
        </div>
        <div style={{ fontSize: 12, fontWeight: 700, color: "var(--c-accent-dark)" }}>{t("arrivingInLabel")} {etaMin} {t("minutesShort")}</div>
      </div>
      <div className="ks-map">
        <div className="ks-map-grid" />
        <div className="ks-map-path" />
        <div style={{ position: "absolute", left: "13%", top: "50%", marginTop: -10 }}>
          <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#fff", border: "2.5px solid var(--c-primary)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--c-primary)" }} />
          </div>
        </div>
        <div style={{ position: "absolute", right: "11%", top: "50%", marginTop: -22 }}>
          <MapPin size={22} color="var(--c-danger)" fill="var(--c-danger)" />
        </div>
        <div className="ks-map-dot" />
      </div>
    </div>
  );
}

/* ============================================================
   MAIN APP
   ============================================================ */
export default function App() {
  const [lang, setLang] = useState(null);
  const [langReturnTo, setLangReturnTo] = useState("login");
  const [authed, setAuthed] = useState(false);
  const [otpStage, setOtpStage] = useState(false);
  const [user, setUser] = useState({ name: "", phone: "", skills: [], rating: 4.8, jobsDone: 12 });
  const [role, setRole] = useState(null);
  const [screen, setScreen] = useState("home");
  const [stack, setStack] = useState([]);

  const [jobs, setJobs] = useState(SEED_JOBS);
  const [myJob, setMyJob] = useState(null);
  const [completedJobs, setCompletedJobs] = useState([]);
  const [draftJob, setDraftJob] = useState({ catKey: "", desc: "", location: "", budget: "", when: "now", photo: null });

  const [walletBalance, setWalletBalance] = useState(1450);
  const [transactions, setTransactions] = useState([
    { id: uid(), label: "Cleaning job — Market Area", amount: 400, type: "credit", date: "Yesterday" },
    { id: uid(), label: "Withdraw to bank", amount: 1000, type: "debit", date: "3 days ago" }
  ]);

  const [online, setOnline] = useState(false);
  const [incomingRequest, setIncomingRequest] = useState(null);
  const [requestSeconds, setRequestSeconds] = useState(15);

  const [chats, setChats] = useState({});
  const [chatInput, setChatInput] = useState("");
  const [activeChatJobId, setActiveChatJobId] = useState(null);

  const [toast, setToast] = useState(null);
  const [showExtraModal, setShowExtraModal] = useState(false);
  const [extraAmount, setExtraAmount] = useState("");
  const [extraReason, setExtraReason] = useState("");
  const [showRating, setShowRating] = useState(false);
  const [ratingValue, setRatingValue] = useState(0);
  const [proofPhoto, setProofPhoto] = useState(null);
  const [showUploadProof, setShowUploadProof] = useState(false);

  const fileInputRef = useRef(null);
  const draftFileInputRef = useRef(null);
  const chatEndRef = useRef(null);
  const radarTimerRef = useRef(null);
  const requestIntervalRef = useRef(null);

  const t = useCallback((key) => (T[lang] && T[lang][key]) || T.en[key] || key, [lang]);

  function flashToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(null), 2400);
  }

  function go(next) {
    setStack((s) => [...s, screen]);
    setScreen(next);
  }
  function backScreen() {
    setStack((s) => {
      if (s.length === 0) { setScreen("home"); return s; }
      const copy = [...s];
      const prev = copy.pop();
      setScreen(prev);
      return copy;
    });
  }
  function tab(next) {
    setStack([]);
    setScreen(next);
  }

  /* ---------- Worker: simulate incoming job pop-up while online ---------- */
  useEffect(() => {
    if (online && role === "worker" && !myJob && !incomingRequest) {
      radarTimerRef.current = setTimeout(() => {
        const open = jobs.filter((j) => !j.taken);
        if (open.length > 0) {
          const job = pick(open);
          setIncomingRequest(job);
          setRequestSeconds(15);
        }
      }, rand(3500, 6000));
    }
    return () => clearTimeout(radarTimerRef.current);
  }, [online, role, myJob, incomingRequest, jobs]);

  useEffect(() => {
    if (incomingRequest) {
      requestIntervalRef.current = setInterval(() => {
        setRequestSeconds((s) => {
          if (s <= 1) {
            clearInterval(requestIntervalRef.current);
            setIncomingRequest(null);
            return 15;
          }
          return s - 1;
        });
      }, 1000);
    }
    return () => clearInterval(requestIntervalRef.current);
  }, [incomingRequest]);

  function acceptIncoming() {
    clearInterval(requestIntervalRef.current);
    const job = incomingRequest;
    setJobs((js) => js.map((j) => (j.id === job.id ? { ...j, taken: true } : j)));
    const newJob = {
      id: uid(), role: "worker", catKey: job.catKey, emoji: job.emoji, desc: job.desc,
      location: job.area + " (" + job.distance + ")", budget: job.budget, status: "matched",
      otherParty: { name: job.posterName, rating: (4 + Math.random()).toFixed(1), jobsDone: rand(5, 80) }
    };
    setMyJob(newJob);
    setIncomingRequest(null);
    setChats((c) => ({ ...c, [newJob.id]: [{ from: "them", text: t("quickReplyOk"), time: "now" }] }));
    tab("home");
    go("activeJob");
  }
  function declineIncoming() {
    clearInterval(requestIntervalRef.current);
    setIncomingRequest(null);
  }

  /* ---------- Customer: post job -> searching -> matched ---------- */
  function submitJob() {
    const job = {
      id: uid(), role: "customer", catKey: draftJob.catKey,
      emoji: CATEGORIES.find((c) => c.key === draftJob.catKey)?.emoji || "🛠️",
      desc: draftJob.desc, location: draftJob.location, budget: Number(draftJob.budget) || 0,
      when: draftJob.when, photo: draftJob.photo, status: "searching"
    };
    setMyJob(job);
    go("searching");
    setTimeout(() => {
      const worker = {
        name: pick(WORKER_NAMES), rating: (4.2 + Math.random() * 0.8).toFixed(1), jobsDone: rand(20, 300)
      };
      setMyJob((j) => ({ ...j, status: "matched", otherParty: worker }));
      setChats((c) => ({ ...c, [job.id]: [{ from: "them", text: "Hi! I've accepted your job, on my way shortly.", time: "now" }] }));
      tab("home");
      go("activeJob");
    }, 2800);
  }

  function cancelSearch() {
    setMyJob(null);
    tab("home");
  }

  /* ---------- Worker job-progress actions ---------- */
  function advanceWorkerStatus() {
    if (!myJob) return;
    if (myJob.status === "matched") setMyJob((j) => ({ ...j, status: "on_way" }));
    else if (myJob.status === "on_way") setMyJob((j) => ({ ...j, status: "in_progress" }));
    else if (myJob.status === "in_progress") setShowUploadProof(true);
  }

  function submitProof() {
    setMyJob((j) => ({ ...j, status: "awaiting_confirm", proofPhoto }));
    setShowUploadProof(false);
    flashToast(t("submitProofBtn"));
  }

  function confirmAndPay() {
    const amount = myJob.budget;
    setMyJob((j) => ({ ...j, status: "completed" }));
    setWalletBalance((b) => b + (myJob.role === "worker" ? 0 : 0));
    if (myJob.role === "customer") {
      // I'm the customer paying out — simulate deduction not tracked (demo)
    }
    flashToast(t("paymentReleasedMsg"));
    setTransactions((tx) => [
      { id: uid(), label: (T[lang]?.[myJob.catKey] || T.en[myJob.catKey]) + " — " + (myJob.location || ""), amount, type: myJob.role === "worker" ? "credit" : "debit", date: "Just now" },
      ...tx
    ]);
    if (myJob.role === "worker") setWalletBalance((b) => b + amount);
    setCompletedJobs((cj) => [{ ...myJob, status: "completed" }, ...cj]);
    setTimeout(() => setShowRating(true), 600);
  }

  function submitRating() {
    setShowRating(false);
    setRatingValue(0);
    flashToast("⭐ Thank you for your feedback!");
    setMyJob(null);
    tab("home");
  }

  function sendExtraRequest() {
    if (!extraAmount) return;
    setShowExtraModal(false);
    flashToast("Request sent to customer...");
    setChats((c) => ({
      ...c,
      [myJob.id]: [...(c[myJob.id] || []), { from: "me", text: `Requested extra ₹${extraAmount} — ${extraReason || "extra work"}`, time: "now" }]
    }));
    setTimeout(() => {
      setMyJob((j) => ({ ...j, budget: Number(j.budget) + Number(extraAmount) }));
      setChats((c) => ({
        ...c,
        [myJob.id]: [...(c[myJob.id] || []), { from: "them", text: `Okay, approved ₹${extraAmount} extra.`, time: "now" }]
      }));
      flashToast(t("extraApprovedToast"));
      setExtraAmount(""); setExtraReason("");
    }, 2200);
  }

  /* ---------- Chat ---------- */
  function openChat(jobId) {
    setActiveChatJobId(jobId);
    go("chatThread");
  }
  function sendMessage(text) {
    const msg = (text || chatInput).trim();
    if (!msg || !activeChatJobId) return;
    setChats((c) => ({ ...c, [activeChatJobId]: [...(c[activeChatJobId] || []), { from: "me", text: msg, time: "now" }] }));
    setChatInput("");
    setTimeout(() => {
      const replies = ["Okay, noted!", "Sure, thank you.", "Sounds good 👍", "Alright, see you soon."];
      setChats((c) => ({ ...c, [activeChatJobId]: [...(c[activeChatJobId] || []), { from: "them", text: pick(replies), time: "now" }] }));
    }, 1300);
  }
  useEffect(() => {
    if (chatEndRef.current) chatEndRef.current.scrollIntoView({ behavior: "smooth" });
  }, [chats, screen]);

  /* ---------- Photo handlers ---------- */
  function handleProofFile(e) {
    const file = e.target.files?.[0];
    if (file) setProofPhoto(URL.createObjectURL(file));
  }
  function handleDraftFile(e) {
    const file = e.target.files?.[0];
    if (file) setDraftJob((d) => ({ ...d, photo: URL.createObjectURL(file) }));
  }

  function logout() {
    if (!window.confirm("Log out of KaamSaathi?")) return;
    setAuthed(false); setOtpStage(false); setRole(null); setMyJob(null);
    setUser({ name: "", phone: "", skills: [], rating: 4.8, jobsDone: 12 });
    setScreen("home"); setStack([]);
  }

  /* ============================================================
     RENDER HELPERS — screens
     ============================================================ */

  function LanguageScreen() {
    const [pending, setPending] = useState(lang);
    return (
      <div className="ks-scroll" style={{ padding: 22, display: "flex", flexDirection: "column" }}>
        <div style={{ textAlign: "center", marginTop: 18, marginBottom: 26 }}>
          <div style={{ fontSize: 44, marginBottom: 8 }}>🛠️</div>
          <div className="ks-display" style={{ fontSize: 26, fontWeight: 800, color: "var(--c-primary)" }}>KaamSaathi</div>
          <div style={{ fontSize: 14, color: "var(--c-ink-soft)", marginTop: 10, fontWeight: 600 }}>
            Choose your language / अपनी भाषा चुनें
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {LANGS.map((l) => (
            <button
              key={l.code}
              onClick={() => setPending(l.code)}
              className="ks-card"
              style={{
                padding: "18px 10px", textAlign: "center", cursor: "pointer",
                borderColor: pending === l.code ? "var(--c-primary)" : "var(--c-border)",
                background: pending === l.code ? "var(--c-primary-light)" : "#fff"
              }}
            >
              <div style={{ fontSize: 20, fontWeight: 700 }}>{l.native}</div>
              <div style={{ fontSize: 12, color: "var(--c-ink-soft)", marginTop: 2 }}>{l.label}</div>
            </button>
          ))}
        </div>
        <div style={{ flex: 1 }} />
        <button
          className="ks-btn ks-btn-primary"
          disabled={!pending}
          style={{ marginTop: 26 }}
          onClick={() => { setLang(pending); setScreen(langReturnTo); }}
        >
          {pending ? T[pending].continueBtn : "Continue"} <ChevronRight size={18} />
        </button>
      </div>
    );
  }

  function LoginScreen() {
    const [name, setName] = useState(user.name);
    const [phone, setPhone] = useState(user.phone);
    const [otp, setOtp] = useState("");
    return (
      <div className="ks-scroll" style={{ padding: 22 }}>
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <button onClick={() => { setLangReturnTo("login"); setScreen("language"); }} style={{ background: "var(--c-primary-light)", border: "none", borderRadius: 999, padding: "7px 12px", display: "flex", alignItems: "center", gap: 6, cursor: "pointer", color: "var(--c-primary)", fontWeight: 700, fontSize: 12 }}>
            <Globe size={14} /> {LANGS.find((l) => l.code === lang)?.native}
          </button>
        </div>
        <div style={{ textAlign: "center", margin: "18px 0 26px" }}>
          <div style={{ fontSize: 40 }}>👷</div>
          <div className="ks-display" style={{ fontSize: 24, fontWeight: 800, color: "var(--c-primary)", marginTop: 6 }}>{t("loginTitle")}</div>
          <div style={{ fontSize: 14, color: "var(--c-ink-soft)", marginTop: 6 }}>{t("loginSub")}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 6 }}>{t("nameLabel")}</div>
            <input className="ks-input" value={name} onChange={(e) => setName(e.target.value)} placeholder={t("namePh")} />
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 6 }}>{t("phoneLabel")}</div>
            <input className="ks-input" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))} placeholder={t("phonePh")} inputMode="numeric" />
          </div>

          {!otpStage ? (
            <button className="ks-btn ks-btn-primary" disabled={!name || phone.length < 10} onClick={() => setOtpStage(true)}>
              {t("sendOtp")}
            </button>
          ) : (
            <>
              <div className="ks-skel">
                <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 6 }}>{t("otpLabel")}</div>
                <input className="ks-input" value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 4))} placeholder="••••" inputMode="numeric" style={{ letterSpacing: 6, textAlign: "center", fontSize: 20 }} />
                <div style={{ fontSize: 12, color: "var(--c-ink-soft)", marginTop: 6 }}>{t("otpHint")}</div>
              </div>
              <button
                className="ks-btn ks-btn-accent"
                disabled={otp.length < 4}
                onClick={() => {
                  setUser((u) => ({ ...u, name, phone }));
                  setAuthed(true);
                  tab("role");
                }}
              >
                {t("verifyBtn")} <Check size={18} />
              </button>
            </>
          )}

          <button
            className="ks-btn ks-btn-ghost"
            onClick={() => { setUser((u) => ({ ...u, name: u.name || "Guest User", phone: u.phone || "9999999999" })); setAuthed(true); tab("role"); }}
          >
            {t("guestContinue")}
          </button>
        </div>
      </div>
    );
  }

  function RoleScreen() {
    return (
      <div className="ks-scroll" style={{ padding: 22 }}>
        <div style={{ textAlign: "center", margin: "22px 0 26px" }}>
          <div className="ks-display" style={{ fontSize: 22, fontWeight: 800 }}>{t("roleTitle")}</div>
          <div style={{ fontSize: 13, color: "var(--c-ink-soft)", marginTop: 6 }}>{t("roleSub")}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <button className="ks-card" style={{ padding: 20, textAlign: "left", cursor: "pointer", display: "flex", gap: 14, alignItems: "center" }} onClick={() => { setRole("customer"); tab("home"); }}>
            <div style={{ fontSize: 34 }}>🙋</div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 16 }}>{t("roleCustomerTitle")}</div>
              <div style={{ fontSize: 13, color: "var(--c-ink-soft)", marginTop: 3 }}>{t("roleCustomerDesc")}</div>
            </div>
          </button>
          <button className="ks-card" style={{ padding: 20, textAlign: "left", cursor: "pointer", display: "flex", gap: 14, alignItems: "center" }} onClick={() => { setRole("worker"); tab("home"); }}>
            <div style={{ fontSize: 34 }}>👷</div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 16 }}>{t("roleWorkerTitle")}</div>
              <div style={{ fontSize: 13, color: "var(--c-ink-soft)", marginTop: 3 }}>{t("roleWorkerDesc")}</div>
            </div>
          </button>
        </div>
      </div>
    );
  }

  function HomeScreen() {
    return (
      <div className="ks-scroll">
        <div style={{ padding: "18px 18px 4px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontSize: 13, color: "var(--c-ink-soft)", fontWeight: 600 }}>{t("homeHelloPrefix")},</div>
            <div className="ks-display" style={{ fontSize: 19, fontWeight: 800 }}>{user.name || "Guest"}</div>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <div style={{ display: "flex", background: "var(--c-primary-light)", borderRadius: 999, padding: 3 }}>
              <button onClick={() => setRole("customer")} className="ks-chip" style={{ border: "none", padding: "6px 11px", background: role === "customer" ? "var(--c-primary)" : "transparent", color: role === "customer" ? "#fff" : "var(--c-primary)" }}>🙋</button>
              <button onClick={() => setRole("worker")} className="ks-chip" style={{ border: "none", padding: "6px 11px", background: role === "worker" ? "var(--c-primary)" : "transparent", color: role === "worker" ? "#fff" : "var(--c-primary)" }}>👷</button>
            </div>
            <Bell size={20} color="var(--c-ink-soft)" />
          </div>
        </div>

        <div style={{ padding: 18 }}>
          {role === "customer" ? (
            <>
              <button className="ks-card" onClick={() => go("postJob")} style={{ width: "100%", textAlign: "left", padding: 20, cursor: "pointer", background: "var(--c-primary)", border: "none", color: "#fff", display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 50, height: 50, borderRadius: 14, background: "rgba(255,255,255,0.18)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>➕</div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 17 }} className="ks-display">{t("postJobBtn")}</div>
                  <div style={{ fontSize: 12.5, opacity: 0.9, marginTop: 2 }}>{t("postJobSub")}</div>
                </div>
                <div style={{ marginLeft: "auto" }}><ChevronRight size={20} /></div>
              </button>

              <div style={{ marginTop: 22, fontSize: 13, fontWeight: 800, color: "var(--c-ink-soft)", textTransform: "uppercase", letterSpacing: 0.4 }}>{t("recentActivity")}</div>
              <div style={{ marginTop: 10 }}>
                {myJob ? (
                  <button className="ks-card" onClick={() => go("activeJob")} style={{ width: "100%", textAlign: "left", padding: 16, cursor: "pointer", display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ fontSize: 26 }}>{myJob.emoji}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: 14 }}>{t(myJob.catKey)}</div>
                      <div style={{ fontSize: 12, color: "var(--c-ink-soft)", marginTop: 2 }}>₹{myJob.budget}</div>
                    </div>
                    <StatusPill status={myJob.status === "searching" ? "matched" : myJob.status} t={t} viewerRole="customer" />
                  </button>
                ) : (
                  <div className="ks-card" style={{ padding: 24, textAlign: "center", color: "var(--c-ink-soft)", fontSize: 13 }}>{t("noRecentActivity")}</div>
                )}
              </div>
            </>
          ) : (
            <>
              <div className="ks-card" style={{ padding: 18, display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 46, height: 46, borderRadius: "50%", background: online ? "var(--c-success-light)" : "#F1EEE5", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{online ? "🟢" : "⚪"}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{online ? t("onlineStatusOn") : t("onlineStatusOff")}</div>
                </div>
                <button
                  className={"ks-btn " + (online ? "ks-btn-danger" : "ks-btn-success")}
                  style={{ padding: "9px 16px", fontSize: 13 }}
                  onClick={() => setOnline((o) => !o)}
                  disabled={!!myJob}
                >
                  {online ? t("goOfflineBtn") : t("goOnlineBtn")}
                </button>
              </div>

              {myJob && (
                <button className="ks-card ks-skel" onClick={() => go("activeJob")} style={{ width: "100%", textAlign: "left", padding: 16, cursor: "pointer", display: "flex", alignItems: "center", gap: 12, marginTop: 14, borderColor: "var(--c-accent)" }}>
                  <div style={{ fontSize: 26 }}>{myJob.emoji}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{t(myJob.catKey)}</div>
                    <div style={{ fontSize: 12, color: "var(--c-ink-soft)", marginTop: 2 }}>₹{myJob.budget} · {myJob.location}</div>
                  </div>
                  <ChevronRight size={18} color="var(--c-ink-soft)" />
                </button>
              )}

              <div style={{ marginTop: 22, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: "var(--c-ink-soft)", textTransform: "uppercase", letterSpacing: 0.4 }}>{t("nearbyJobsTitle")}</div>
                <button onClick={() => go("jobFeed")} style={{ background: "none", border: "none", color: "var(--c-primary)", fontWeight: 700, fontSize: 12.5, cursor: "pointer" }}>{t("findJobsBtn")}</button>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 10 }}>
                {jobs.filter((j) => !j.taken).slice(0, 3).map((j) => (
                  <div key={j.id} className="ks-card" style={{ padding: 14, display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ fontSize: 24 }}>{j.emoji}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: 13.5 }}>{t(j.catKey)}</div>
                      <div style={{ fontSize: 12, color: "var(--c-ink-soft)", marginTop: 2 }}>{j.area} · {j.distance}</div>
                    </div>
                    <div style={{ fontWeight: 800, fontSize: 14, color: "var(--c-primary)" }}>₹{j.budget}</div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  function PostJobScreen() {
    const canSubmit = draftJob.catKey && draftJob.desc && draftJob.location && draftJob.budget;
    return (
      <>
        <TopBar title={t("postJobHeader")} onBack={backScreen} />
        <div className="ks-scroll" style={{ padding: 18, paddingBottom: 100 }}>
          <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 10 }}>{t("selectCategoryLabel")}</div>
          <div className="ks-cat-grid">
            {CATEGORIES.map((c) => (
              <div key={c.key} className={"ks-cat-card" + (draftJob.catKey === c.key ? " active" : "")} onClick={() => setDraftJob((d) => ({ ...d, catKey: c.key }))}>
                <div style={{ fontSize: 26 }}>{c.emoji}</div>
                <div style={{ fontSize: 11.5, fontWeight: 700, lineHeight: 1.2 }}>{t(c.key)}</div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 8 }}>{t("describeWorkLabel")}</div>
            <textarea className="ks-input" rows={3} value={draftJob.desc} onChange={(e) => setDraftJob((d) => ({ ...d, desc: e.target.value }))} placeholder={t("describeWorkPh")} style={{ resize: "none" }} />
          </div>

          <div style={{ marginTop: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 8 }}>{t("locationLabel")}</div>
            <input className="ks-input" value={draftJob.location} onChange={(e) => setDraftJob((d) => ({ ...d, location: e.target.value }))} placeholder={t("locationPh")} />
            <button onClick={() => setDraftJob((d) => ({ ...d, location: "Current Location, 0.3 km" }))} style={{ marginTop: 8, background: "none", border: "none", color: "var(--c-primary)", fontWeight: 700, fontSize: 12.5, display: "flex", alignItems: "center", gap: 5, cursor: "pointer" }}>
              <MapPin size={14} /> {t("useCurrentLocationBtn")}
            </button>
          </div>

          <div style={{ marginTop: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 8 }}>{t("budgetLabel")}</div>
            <input className="ks-input" value={draftJob.budget} onChange={(e) => setDraftJob((d) => ({ ...d, budget: e.target.value.replace(/\D/g, "") }))} placeholder={t("budgetPh")} inputMode="numeric" />
          </div>

          <div style={{ marginTop: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 8 }}>{t("whenLabel")}</div>
            <div style={{ display: "flex", gap: 10 }}>
              <div className={"ks-chip" + (draftJob.when === "now" ? " ks-chip-active" : "")} onClick={() => setDraftJob((d) => ({ ...d, when: "now" }))}>{t("whenNow")}</div>
              <div className={"ks-chip" + (draftJob.when === "schedule" ? " ks-chip-active" : "")} onClick={() => setDraftJob((d) => ({ ...d, when: "schedule" }))}>{t("whenSchedule")}</div>
            </div>
          </div>

          <div style={{ marginTop: 16 }}>
            <input type="file" accept="image/*" ref={draftFileInputRef} style={{ display: "none" }} onChange={handleDraftFile} />
            {draftJob.photo ? (
              <img src={draftJob.photo} alt="job" style={{ width: "100%", height: 140, objectFit: "cover", borderRadius: 14, border: "1px solid var(--c-border)" }} onClick={() => draftFileInputRef.current.click()} />
            ) : (
              <button className="ks-btn ks-btn-outline" onClick={() => draftFileInputRef.current.click()} style={{ width: "100%" }}>
                <Camera size={17} /> {t("addPhotoBtn")}
              </button>
            )}
          </div>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: 16, background: "linear-gradient(transparent, var(--c-bg) 30%)" }}>
          <button className="ks-btn ks-btn-accent" disabled={!canSubmit} onClick={submitJob} style={{ width: "100%" }}>
            {t("postJobSubmitBtn")}
          </button>
        </div>
      </>
    );
  }

  function SearchingScreen() {
    return (
      <div className="ks-scroll" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24, minHeight: "100%" }}>
        <div className="ks-radar-wrap">
          <div className="ks-radar-ring" />
          <div className="ks-radar-ring" />
          <div className="ks-radar-ring" />
          <div style={{ width: 70, height: 70, borderRadius: "50%", background: "var(--c-primary)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, zIndex: 2, boxShadow: "0 10px 30px rgba(27,77,107,0.35)" }}>
            {myJob?.emoji || "🔍"}
          </div>
        </div>
        <div className="ks-display" style={{ fontSize: 18, fontWeight: 800, marginTop: 28, textAlign: "center" }}>{t("searchingTitle")}</div>
        <div style={{ fontSize: 13, color: "var(--c-ink-soft)", marginTop: 6, textAlign: "center" }}>{t("searchingSub")}</div>
        <button className="ks-btn ks-btn-ghost" style={{ marginTop: 30 }} onClick={cancelSearch}>{t("cancelSearchBtn")}</button>
      </div>
    );
  }

  function ActiveJobScreen() {
    if (!myJob) return null;
    const viewerRole = myJob.role;
    const otherParty = myJob.otherParty || { name: "—", rating: "4.8", jobsDone: 0 };
    const eta = myJob.status === "matched" ? 12 : myJob.status === "on_way" ? 6 : 2;
    const hasChat = (chats[myJob.id] || []).length > 0;

    return (
      <>
        <TopBar
          title={t(myJob.catKey)}
          onBack={backScreen}
          right={
            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={() => flashToast("📞 Calling " + otherParty.name + "...")} style={{ background: "none", border: "none", cursor: "pointer" }}><Phone size={19} color="var(--c-primary)" /></button>
              <button onClick={() => openChat(myJob.id)} style={{ background: "none", border: "none", cursor: "pointer", position: "relative" }}>
                <MessageCircle size={19} color="var(--c-primary)" />
              </button>
            </div>
          }
        />
        <div className="ks-scroll" style={{ padding: 16, paddingBottom: 110, display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <StatusPill status={myJob.status} t={t} viewerRole={viewerRole} />
            <div style={{ fontWeight: 800, fontSize: 16, color: "var(--c-primary)" }}>₹{myJob.budget}</div>
          </div>

          {myJob.status !== "completed" && myJob.status !== "awaiting_confirm" && (
            <LiveMap t={t} etaMin={eta} />
          )}

          <div className="ks-card" style={{ padding: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 46, height: 46, borderRadius: "50%", background: "var(--c-primary-light)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: "var(--c-primary)", fontSize: 16 }}>
                {otherParty.name?.[0] || "?"}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 14.5 }}>{otherParty.name}</div>
                <div style={{ fontSize: 12, color: "var(--c-ink-soft)", display: "flex", alignItems: "center", gap: 4, marginTop: 2 }}>
                  <Star size={12} fill="var(--c-accent)" color="var(--c-accent)" /> {otherParty.rating} · {otherParty.jobsDone} {t("jobsDoneLabel")}
                </div>
              </div>
              {myJob.status === "completed" && <CheckCircle size={20} color="var(--c-success)" />}
            </div>
          </div>

          <div className="ks-card" style={{ padding: 16 }}>
            <div style={{ fontSize: 12.5, fontWeight: 800, color: "var(--c-ink-soft)", marginBottom: 6 }}>{t("jobDetailsLabel")}</div>
            <div style={{ fontSize: 14, lineHeight: 1.5 }}>{myJob.desc || "—"}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 10, fontSize: 12.5, color: "var(--c-ink-soft)" }}>
              <MapPin size={13} /> {myJob.location || "—"}
            </div>
          </div>

          <div className="ks-card" style={{ padding: 14, background: "var(--c-accent-light)", border: "1px solid #F0D9AF", display: "flex", gap: 10, alignItems: "flex-start" }}>
            <AlertTriangle size={17} color="var(--c-accent-dark)" style={{ flexShrink: 0, marginTop: 1 }} />
            <div style={{ fontSize: 12.5, color: "var(--c-accent-dark)", fontWeight: 600, lineHeight: 1.4 }}>{t("policyBannerText")}</div>
          </div>

          {viewerRole === "worker" && myJob.status === "in_progress" && (
            <button className="ks-btn ks-btn-outline" onClick={() => setShowExtraModal(true)}>{t("extraWorkBtn")}</button>
          )}

          {showUploadProof && (
            <div className="ks-card ks-skel" style={{ padding: 16 }}>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{t("uploadProofTitle")}</div>
              <div style={{ fontSize: 12.5, color: "var(--c-ink-soft)", marginTop: 4 }}>{t("uploadProofSub")}</div>
              <input type="file" accept="image/*" ref={fileInputRef} style={{ display: "none" }} onChange={handleProofFile} />
              {proofPhoto ? (
                <img src={proofPhoto} alt="proof" style={{ width: "100%", height: 130, objectFit: "cover", borderRadius: 12, marginTop: 10 }} onClick={() => fileInputRef.current.click()} />
              ) : (
                <button className="ks-btn ks-btn-outline" style={{ width: "100%", marginTop: 10 }} onClick={() => fileInputRef.current.click()}>
                  <Camera size={16} /> {t("choosePhotoBtn")}
                </button>
              )}
              <button className="ks-btn ks-btn-success" style={{ width: "100%", marginTop: 10 }} disabled={!proofPhoto} onClick={submitProof}>
                {t("submitProofBtn")}
              </button>
            </div>
          )}

          {viewerRole === "customer" && myJob.status === "awaiting_confirm" && (
            <div className="ks-card ks-skel" style={{ padding: 16 }}>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 8 }}>{t("uploadProofTitle")}</div>
              {myJob.proofPhoto && <img src={myJob.proofPhoto} alt="proof" style={{ width: "100%", height: 150, objectFit: "cover", borderRadius: 12 }} />}
              <div style={{ fontSize: 12, color: "var(--c-ink-soft)", marginTop: 8 }}>{t("confirmCompletionSub")}</div>
            </div>
          )}

          {myJob.status === "completed" && (
            <div className="ks-card" style={{ padding: 22, textAlign: "center", background: "var(--c-success-light)", border: "1px solid #BFE0C9" }}>
              <CheckCircle size={36} color="var(--c-success)" />
              <div style={{ fontWeight: 800, fontSize: 15, marginTop: 8, color: "var(--c-success)" }}>{t("paymentReleasedMsg")}</div>
            </div>
          )}
        </div>

        {myJob.status !== "completed" && (
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: 16, background: "linear-gradient(transparent, var(--c-bg) 30%)" }}>
            {viewerRole === "worker" && myJob.status === "matched" && (
              <button className="ks-btn ks-btn-primary" style={{ width: "100%" }} onClick={advanceWorkerStatus}>{t("markOnWayBtn")}</button>
            )}
            {viewerRole === "worker" && myJob.status === "on_way" && (
              <button className="ks-btn ks-btn-primary" style={{ width: "100%" }} onClick={advanceWorkerStatus}>{t("startJobBtn")}</button>
            )}
            {viewerRole === "worker" && myJob.status === "in_progress" && !showUploadProof && (
              <button className="ks-btn ks-btn-accent" style={{ width: "100%" }} onClick={advanceWorkerStatus}>{t("markCompleteBtn")}</button>
            )}
            {viewerRole === "worker" && myJob.status === "awaiting_confirm" && (
              <div style={{ textAlign: "center", fontSize: 13, color: "var(--c-ink-soft)", fontWeight: 600, padding: 10 }}>{t("statusAwaitingConfirm")}</div>
            )}
            {viewerRole === "customer" && (myJob.status === "matched" || myJob.status === "on_way" || myJob.status === "in_progress") && (
              <button className="ks-btn ks-btn-ghost" style={{ width: "100%" }} onClick={() => { if (window.confirm(t("cancelJobBtn") + "?")) { setMyJob(null); tab("home"); } }}>{t("cancelJobBtn")}</button>
            )}
            {viewerRole === "customer" && myJob.status === "awaiting_confirm" && (
              <button className="ks-btn ks-btn-success" style={{ width: "100%" }} onClick={confirmAndPay}>{t("confirmCompletionBtn")}</button>
            )}
          </div>
        )}
      </>
    );
  }

  function JobFeedScreen() {
    return (
      <>
        <TopBar
          title={t("nearbyJobsTitle")}
          onBack={backScreen}
          right={
            <button className={"ks-chip" + (online ? " ks-chip-active" : "")} style={{ padding: "6px 10px", fontSize: 11.5 }} onClick={() => setOnline((o) => !o)}>
              {online ? "🟢" : "⚪"} {online ? t("goOfflineBtn") : t("goOnlineBtn")}
            </button>
          }
        />
        <div className="ks-scroll" style={{ padding: 16, display: "flex", flexDirection: "column", gap: 12 }}>
          {jobs.filter((j) => !j.taken).length === 0 && (
            <div className="ks-card" style={{ padding: 30, textAlign: "center", color: "var(--c-ink-soft)" }}>{t("noNearbyJobs")}</div>
          )}
          {jobs.filter((j) => !j.taken).map((j) => (
            <div key={j.id} className="ks-card" style={{ padding: 16 }}>
              <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <div style={{ fontSize: 28 }}>{j.emoji}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{t(j.catKey)}</div>
                  <div style={{ fontSize: 12.5, color: "var(--c-ink-soft)", marginTop: 3, lineHeight: 1.4 }}>{j.desc}</div>
                  <div style={{ display: "flex", gap: 10, marginTop: 8, fontSize: 12, color: "var(--c-ink-soft)" }}>
                    <span style={{ display: "flex", alignItems: "center", gap: 3 }}><MapPin size={12} /> {j.area} · {j.distance}</span>
                  </div>
                </div>
                <div style={{ fontWeight: 800, color: "var(--c-primary)", fontSize: 15 }}>₹{j.budget}</div>
              </div>
              <button
                className="ks-btn ks-btn-primary"
                style={{ width: "100%", marginTop: 12, padding: "10px" }}
                onClick={() => {
                  setJobs((js) => js.map((x) => (x.id === j.id ? { ...x, taken: true } : x)));
                  const newJob = {
                    id: uid(), role: "worker", catKey: j.catKey, emoji: j.emoji, desc: j.desc,
                    location: j.area + " (" + j.distance + ")", budget: j.budget, status: "matched",
                    otherParty: { name: j.posterName, rating: (4 + Math.random()).toFixed(1), jobsDone: rand(5, 80) }
                  };
                  setMyJob(newJob);
                  setChats((c) => ({ ...c, [newJob.id]: [{ from: "them", text: t("quickReplyOk"), time: "now" }] }));
                  tab("home");
                  go("activeJob");
                }}
              >
                {t("acceptBtn")}
              </button>
            </div>
          ))}
        </div>
      </>
    );
  }

  function MyJobsScreen() {
    const [tabSel, setTabSel] = useState("active");
    return (
      <>
        <TopBar title={t("myJobsTitle")} />
        <div style={{ display: "flex", gap: 10, padding: "12px 16px 0" }}>
          <div className={"ks-chip" + (tabSel === "active" ? " ks-chip-active" : "")} onClick={() => setTabSel("active")}>{t("activeTab")}</div>
          <div className={"ks-chip" + (tabSel === "history" ? " ks-chip-active" : "")} onClick={() => setTabSel("history")}>{t("historyTab")}</div>
        </div>
        <div className="ks-scroll" style={{ padding: 16, display: "flex", flexDirection: "column", gap: 12 }}>
          {tabSel === "active" ? (
            myJob && myJob.status !== "completed" ? (
              <button className="ks-card" onClick={() => { tab("home"); go("activeJob"); }} style={{ width: "100%", textAlign: "left", padding: 16, cursor: "pointer", display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ fontSize: 26 }}>{myJob.emoji}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{t(myJob.catKey)}</div>
                  <div style={{ fontSize: 12, color: "var(--c-ink-soft)", marginTop: 2 }}>₹{myJob.budget}</div>
                </div>
                <StatusPill status={myJob.status === "searching" ? "matched" : myJob.status} t={t} viewerRole={myJob.role} />
              </button>
            ) : (
              <div className="ks-card" style={{ padding: 30, textAlign: "center", color: "var(--c-ink-soft)" }}>{t("noActiveJobs")}</div>
            )
          ) : completedJobs.length > 0 ? (
            completedJobs.map((j) => (
              <div key={j.id} className="ks-card" style={{ padding: 16, display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ fontSize: 26 }}>{j.emoji}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{t(j.catKey)}</div>
                  <div style={{ fontSize: 12, color: "var(--c-ink-soft)", marginTop: 2 }}>₹{j.budget} · {j.location}</div>
                </div>
                <CheckCircle size={18} color="var(--c-success)" />
              </div>
            ))
          ) : (
            <div className="ks-card" style={{ padding: 30, textAlign: "center", color: "var(--c-ink-soft)" }}>{t("noHistoryJobs")}</div>
          )}
        </div>
      </>
    );
  }

  function ChatListScreen() {
    const entries = myJob && chats[myJob.id] ? [myJob] : [];
    return (
      <>
        <TopBar title={t("chatNav")} />
        <div className="ks-scroll" style={{ padding: 16, display: "flex", flexDirection: "column", gap: 10 }}>
          {entries.length === 0 ? (
            <div className="ks-card" style={{ padding: 30, textAlign: "center", color: "var(--c-ink-soft)" }}>{t("noChatsYet")}</div>
          ) : (
            entries.map((j) => {
              const msgs = chats[j.id] || [];
              const last = msgs[msgs.length - 1];
              return (
                <button key={j.id} className="ks-card" onClick={() => openChat(j.id)} style={{ width: "100%", textAlign: "left", padding: 14, display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}>
                  <div style={{ width: 44, height: 44, borderRadius: "50%", background: "var(--c-primary-light)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: "var(--c-primary)" }}>
                    {(j.otherParty?.name || "?")[0]}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{j.otherParty?.name}</div>
                    <div style={{ fontSize: 12.5, color: "var(--c-ink-soft)", marginTop: 2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{last?.text}</div>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </>
    );
  }

  function ChatThreadScreen() {
    const job = myJob && myJob.id === activeChatJobId ? myJob : null;
    const msgs = chats[activeChatJobId] || [];
    return (
      <>
        <TopBar
          title={job?.otherParty?.name || t("chatNav")}
          onBack={backScreen}
          right={<button onClick={() => flashToast("📞 Calling...")} style={{ background: "none", border: "none", cursor: "pointer" }}><Phone size={18} color="var(--c-primary)" /></button>}
        />
        <div className="ks-scroll" style={{ padding: 16, display: "flex", flexDirection: "column" }}>
          {msgs.map((m, i) => (
            <div key={i} className="ks-msg-row" style={{ justifyContent: m.from === "me" ? "flex-end" : "flex-start" }}>
              <div className="ks-msg-bubble" style={{ background: m.from === "me" ? "var(--c-primary)" : "#fff", color: m.from === "me" ? "#fff" : "var(--c-ink)", border: m.from === "me" ? "none" : "1px solid var(--c-border)" }}>
                {m.text}
              </div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>
        <div style={{ padding: "8px 12px 0", display: "flex", gap: 8, overflowX: "auto" }}>
          {[t("quickReplyOnWay"), t("quickReplyDone"), t("quickReplyOk")].map((q) => (
            <div key={q} className="ks-chip" style={{ whiteSpace: "nowrap" }} onClick={() => sendMessage(q)}>{q}</div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 8, padding: 12, borderTop: "1px solid var(--c-border)", background: "#fff" }}>
          <input className="ks-input" value={chatInput} onChange={(e) => setChatInput(e.target.value)} placeholder={t("typeMsgPh")} onKeyDown={(e) => e.key === "Enter" && sendMessage()} />
          <button onClick={() => sendMessage()} className="ks-btn ks-btn-primary" style={{ padding: "0 16px" }}><Send size={17} /></button>
        </div>
      </>
    );
  }

  function WalletScreen() {
    return (
      <>
        <TopBar title={t("walletTitle")} />
        <div className="ks-scroll" style={{ padding: 16 }}>
          <div className="ks-card" style={{ padding: 22, background: "var(--c-primary)", color: "#fff", border: "none", textAlign: "center" }}>
            <div style={{ fontSize: 12.5, opacity: 0.85, fontWeight: 600 }}>{t("balanceLabel")}</div>
            <div className="ks-display" style={{ fontSize: 34, fontWeight: 800, marginTop: 6 }}>₹{walletBalance.toLocaleString("en-IN")}</div>
            <button className="ks-btn" style={{ background: "#fff", color: "var(--c-primary)", marginTop: 14, width: "100%" }} onClick={() => flashToast("Withdrawal request sent ✓")}>
              <Wallet size={16} /> {t("withdrawBtn")}
            </button>
          </div>
          <div style={{ fontSize: 12, color: "var(--c-ink-soft)", marginTop: 12, textAlign: "center", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
            <Shield size={13} /> {t("escrowNote")}
          </div>

          <div style={{ marginTop: 22, fontSize: 13, fontWeight: 800, color: "var(--c-ink-soft)", textTransform: "uppercase" }}>{t("historyTitle")}</div>
          <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 10 }}>
            {transactions.map((tx) => (
              <div key={tx.id} className="ks-card" style={{ padding: 14, display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 38, height: 38, borderRadius: "50%", background: tx.type === "credit" ? "var(--c-success-light)" : "var(--c-danger-light)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: tx.type === "credit" ? "var(--c-success)" : "var(--c-danger)" }}>
                  {tx.type === "credit" ? "+" : "−"}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 13.5 }}>{tx.label}</div>
                  <div style={{ fontSize: 11.5, color: "var(--c-ink-soft)", marginTop: 2 }}>{tx.date}</div>
                </div>
                <div style={{ fontWeight: 800, fontSize: 14, color: tx.type === "credit" ? "var(--c-success)" : "var(--c-danger)" }}>
                  {tx.type === "credit" ? "+" : "−"}₹{tx.amount}
                </div>
              </div>
            ))}
          </div>
        </div>
      </>
    );
  }

  function ProfileScreen() {
    return (
      <>
        <TopBar title={t("profileTitle")} />
        <div className="ks-scroll" style={{ padding: 16 }}>
          <div className="ks-card" style={{ padding: 20, display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 58, height: 58, borderRadius: "50%", background: "var(--c-primary)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 22 }}>
              {(user.name || "G")[0]}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 800, fontSize: 16 }}>{user.name || "Guest"}</div>
              <div style={{ fontSize: 12.5, color: "var(--c-ink-soft)", marginTop: 2 }}>{user.phone}</div>
              <div style={{ fontSize: 12, color: "var(--c-ink-soft)", marginTop: 4, display: "flex", alignItems: "center", gap: 4 }}>
                <Star size={12} fill="var(--c-accent)" color="var(--c-accent)" /> {user.rating} · {user.jobsDone} {t("jobsDoneLabel")}
              </div>
            </div>
          </div>

          <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 10 }}>
            <button onClick={() => { setLangReturnTo("profile"); go("language"); }} className="ks-card" style={{ padding: 15, display: "flex", alignItems: "center", gap: 12, textAlign: "left", cursor: "pointer" }}>
              <Languages size={18} color="var(--c-primary)" />
              <div style={{ flex: 1, fontWeight: 700, fontSize: 14 }}>{t("myLanguage")}</div>
              <div style={{ fontSize: 12.5, color: "var(--c-ink-soft)" }}>{LANGS.find((l) => l.code === lang)?.native}</div>
              <ChevronRight size={16} color="var(--c-ink-soft)" />
            </button>

            {role === "worker" && (
              <div className="ks-card" style={{ padding: 15 }}>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{t("mySkillsLabel")}</div>
                <div style={{ fontSize: 12, color: "var(--c-ink-soft)", marginTop: 3, marginBottom: 10 }}>{t("skillsHint")}</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {CATEGORIES.filter((c) => c.key !== "cat_other").map((c) => {
                    const active = user.skills.includes(c.key);
                    return (
                      <div
                        key={c.key}
                        className={"ks-chip" + (active ? " ks-chip-active" : "")}
                        onClick={() => setUser((u) => ({ ...u, skills: active ? u.skills.filter((s) => s !== c.key) : [...u.skills, c.key] }))}
                      >
                        {c.emoji} {t(c.key)}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <button className="ks-card" style={{ padding: 15, display: "flex", alignItems: "center", gap: 12, textAlign: "left", cursor: "pointer" }} onClick={() => flashToast("Demo mode — edit coming soon")}>
              <User size={18} color="var(--c-primary)" />
              <div style={{ flex: 1, fontWeight: 700, fontSize: 14 }}>{t("editProfileBtn")}</div>
              <ChevronRight size={16} color="var(--c-ink-soft)" />
            </button>

            <button className="ks-btn ks-btn-outline" style={{ marginTop: 8, color: "var(--c-danger)", borderColor: "var(--c-danger)" }} onClick={logout}>
              <LogOut size={17} /> {t("logoutBtn")}
            </button>
          </div>
        </div>
      </>
    );
  }

  /* ---------- Overlays ---------- */
  function IncomingRequestOverlay() {
    if (!incomingRequest) return null;
    const r = 54, circumference = 2 * Math.PI * r;
    const progress = (requestSeconds / 15) * circumference;
    return (
      <div className="ks-overlay" style={{ alignItems: "center", justifyContent: "center" }}>
        <div className="ks-sheet ks-skel" style={{ borderRadius: 26, margin: 16, textAlign: "center", maxWidth: 360 }}>
          <div style={{ fontWeight: 800, fontSize: 13, color: "var(--c-accent-dark)", textTransform: "uppercase", letterSpacing: 0.5 }}>{t("incomingRequestTitle")}</div>
          <div style={{ position: "relative", width: 130, height: 130, margin: "16px auto" }}>
            <svg width="130" height="130" className="ks-ring-svg">
              <circle cx="65" cy="65" r={r} stroke="#EFE9DA" strokeWidth="8" fill="none" />
              <circle cx="65" cy="65" r={r} stroke="var(--c-accent)" strokeWidth="8" fill="none"
                strokeDasharray={circumference} strokeDashoffset={circumference - progress}
                strokeLinecap="round" style={{ transition: "stroke-dashoffset 1s linear" }} />
            </svg>
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
              <div style={{ fontSize: 32 }}>{incomingRequest.emoji}</div>
              <div style={{ fontWeight: 800, fontSize: 15 }}>{requestSeconds}s</div>
            </div>
          </div>
          <div style={{ fontWeight: 800, fontSize: 16 }}>{t(incomingRequest.catKey)}</div>
          <div style={{ fontSize: 13, color: "var(--c-ink-soft)", marginTop: 4 }}>{incomingRequest.desc}</div>
          <div style={{ display: "flex", justifyContent: "center", gap: 16, marginTop: 12, fontSize: 12.5, color: "var(--c-ink-soft)" }}>
            <span style={{ display: "flex", alignItems: "center", gap: 4 }}><MapPin size={13} /> {incomingRequest.distance}</span>
            <span style={{ display: "flex", alignItems: "center", gap: 4, color: "var(--c-primary)", fontWeight: 800 }}>₹{incomingRequest.budget}</span>
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 22 }}>
            <button className="ks-btn ks-btn-outline" style={{ flex: 1, borderColor: "var(--c-danger)", color: "var(--c-danger)" }} onClick={declineIncoming}>
              <X size={17} /> {t("declineBtn")}
            </button>
            <button className="ks-btn ks-btn-success" style={{ flex: 1 }} onClick={acceptIncoming}>
              <Check size={17} /> {t("acceptBtn")}
            </button>
          </div>
        </div>
      </div>
    );
  }

  function ExtraWorkOverlay() {
    if (!showExtraModal) return null;
    return (
      <div className="ks-overlay">
        <div className="ks-sheet">
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <AlertTriangle size={20} color="var(--c-accent-dark)" />
            <div style={{ fontWeight: 800, fontSize: 16 }}>{t("extraWorkTitle")}</div>
          </div>
          <div style={{ fontSize: 13, color: "var(--c-ink-soft)", marginTop: 8, lineHeight: 1.5 }}>{t("extraWorkBody")}</div>
          <div style={{ marginTop: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 6 }}>{t("extraWorkAmountLabel")}</div>
            <input className="ks-input" value={extraAmount} onChange={(e) => setExtraAmount(e.target.value.replace(/\D/g, ""))} placeholder="₹" inputMode="numeric" />
          </div>
          <div style={{ marginTop: 12 }}>
            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 6 }}>{t("extraWorkReasonLabel")}</div>
            <input className="ks-input" value={extraReason} onChange={(e) => setExtraReason(e.target.value)} placeholder={t("extraWorkReasonPh")} />
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
            <button className="ks-btn ks-btn-ghost" style={{ flex: 1 }} onClick={() => setShowExtraModal(false)}>{t("skipBtn")}</button>
            <button className="ks-btn ks-btn-accent" style={{ flex: 1 }} disabled={!extraAmount} onClick={sendExtraRequest}>{t("sendRequestBtn")}</button>
          </div>
        </div>
      </div>
    );
  }

  function RatingOverlay() {
    if (!showRating) return null;
    const isWorkerViewer = myJob?.role === "worker";
    return (
      <div className="ks-overlay" style={{ alignItems: "center", justifyContent: "center" }}>
        <div className="ks-sheet ks-skel" style={{ borderRadius: 24, margin: 16, textAlign: "center" }}>
          <div style={{ fontSize: 30 }}>🎉</div>
          <div style={{ fontWeight: 800, fontSize: 17, marginTop: 8 }}>{t("rateExperienceTitle")}</div>
          <div style={{ fontSize: 13, color: "var(--c-ink-soft)", marginTop: 4 }}>{isWorkerViewer ? t("rateCustomerPrompt") : t("rateWorkerPrompt")}</div>
          <div style={{ marginTop: 18 }}>
            <Stars value={ratingValue} onChange={setRatingValue} />
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 22 }}>
            <button className="ks-btn ks-btn-ghost" style={{ flex: 1 }} onClick={submitRating}>{t("skipBtn")}</button>
            <button className="ks-btn ks-btn-accent" style={{ flex: 1 }} disabled={!ratingValue} onClick={submitRating}>{t("submitRatingBtn")}</button>
          </div>
        </div>
      </div>
    );
  }

  /* ============================================================
     BOTTOM NAV + ROUTING
     ============================================================ */
  const NAV_SCREENS = ["home", "myJobs", "chatList", "wallet", "profile"];
  const showBottomNav = NAV_SCREENS.includes(screen);

  function BottomNav() {
    const items = [
      { key: "home", icon: Home, label: t("homeNav") },
      { key: "myJobs", icon: Briefcase, label: t("jobsNav") },
      { key: "chatList", icon: MessageCircle, label: t("chatNav") },
      { key: "wallet", icon: Wallet, label: t("walletNav") },
      { key: "profile", icon: User, label: t("profileNav") }
    ];
    return (
      <div className="ks-bottomnav">
        {items.map((it) => {
          const Icon = it.icon;
          const active = screen === it.key;
          return (
            <button key={it.key} className={"ks-navitem" + (active ? " active" : "")} onClick={() => tab(it.key)}>
              <Icon size={20} strokeWidth={active ? 2.5 : 2} />
              <span>{it.label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  function renderScreen() {
    switch (screen) {
      case "language": return <LanguageScreen />;
      case "login": return <LoginScreen />;
      case "role": return <RoleScreen />;
      case "home": return <HomeScreen />;
      case "postJob": return <PostJobScreen />;
      case "searching": return <SearchingScreen />;
      case "activeJob": return <ActiveJobScreen />;
      case "jobFeed": return <JobFeedScreen />;
      case "myJobs": return <MyJobsScreen />;
      case "chatList": return <ChatListScreen />;
      case "chatThread": return <ChatThreadScreen />;
      case "wallet": return <WalletScreen />;
      case "profile": return <ProfileScreen />;
      default: return <HomeScreen />;
    }
  }

  /* ---------- pre-auth gating ---------- */
  let body;
  if (!lang) {
    body = <LanguageScreen />;
  } else if (!authed) {
    body = screen === "language" ? <LanguageScreen /> : <LoginScreen />;
  } else if (!role) {
    body = screen === "language" ? <LanguageScreen /> : <RoleScreen />;
  } else {
    body = renderScreen();
  }

  return (
    <div className="ks-root">
      <GlobalStyle />
      <div className="ks-outer">
        <div className="ks-shell">
          {body}
          {authed && role && showBottomNav && <BottomNav />}
          <Toast text={toast} />
          <IncomingRequestOverlay />
          <ExtraWorkOverlay />
          <RatingOverlay />
        </div>
      </div>
    </div>
  );
}