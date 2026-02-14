import React, { useState, useRef } from 'react';
import { Heart, MessageCircle, Gift, Users, Sparkles, BarChart3, Handshake, Lightbulb, Share2, ChevronRight } from 'lucide-react';

const loveLanguages = {
  wordsOfAffirmation: {
    name: "Words of Affirmation",
    shortName: "Words",
    icon: MessageCircle,
    emoji: "\u{1F4AC}",
    description: "You thrive on verbal expressions of love. Compliments, 'I love you's, encouragement texts, and hearing why you matter fuel your soul.",
    traits: [
      "Screenshots of sweet texts are your love language proof",
      "You remember exact phrases people said to you",
      "Silence in arguments hurts more than harsh words",
      "You notice when someone doesn't text back enthusiastically"
    ],
    tips: "Tell your people: You need to hear how they feel. Don't assume they know you need words - ask for those affirmations!",
    color: "from-pink-400 to-rose-500",
    barColor: "bg-rose-500",
    bgLight: "bg-pink-50",
    howToLove: [
      "Leave unexpected notes or texts telling them why they matter",
      "Be specific with compliments - 'I love how you always...'",
      "Say 'I love you' or 'I appreciate you' often and mean it",
      "Verbally acknowledge their efforts and achievements",
      "Send voice notes - hearing your voice means everything"
    ],
    selfLove: "Write yourself affirmations. Keep a compliment folder. Record your wins. You deserve the words you give others.",
    bridgeTips: {
      qualityTime: "While spending time together, use words to express how much you value the moment.",
      physicalTouch: "Pair physical affection with verbal affirmations - say what you feel while you hug.",
      actsOfService: "When doing things for them, explain why you're doing it with words of love.",
      receivingGifts: "Include heartfelt notes with any gifts - the words matter more than the wrapping."
    }
  },
  qualityTime: {
    name: "Quality Time",
    shortName: "Time",
    icon: Users,
    emoji: "\u23F0",
    description: "Undivided attention is everything. You'd rather have someone's full presence than any gift. Phone away, just vibing together.",
    traits: [
      "Being on their phone while with you feels like rejection",
      "You'd choose a deep 1-on-1 over any party",
      "You notice when someone makes time for you",
      "Long-distance is your nightmare"
    ],
    tips: "Tell your people: Their presence matters more than presents. Schedule quality time like you'd schedule anything important.",
    color: "from-purple-400 to-indigo-500",
    barColor: "bg-indigo-500",
    bgLight: "bg-purple-50",
    howToLove: [
      "Put your phone away when you're together - full attention",
      "Plan one-on-one hangouts, not always group settings",
      "Create rituals like weekly dinner or morning coffee together",
      "Be fully present - eye contact, active listening",
      "Prioritize showing up even when you're busy"
    ],
    selfLove: "Schedule solo dates. Journal without distractions. Give yourself the undivided attention you crave from others.",
    bridgeTips: {
      wordsOfAffirmation: "During quality time, share what you appreciate about them verbally.",
      physicalTouch: "Be close during your time together - sit next to them, hold hands.",
      actsOfService: "Spend time doing helpful things together - cook a meal, clean up as a team.",
      receivingGifts: "Gift experiences rather than things - concert tickets, adventure days."
    }
  },
  physicalTouch: {
    name: "Physical Touch",
    shortName: "Touch",
    icon: Heart,
    emoji: "\u{1F917}",
    description: "Physical connection speaks louder than words. Hugs, hand-holding, sitting close - that's how you feel loved and safe.",
    traits: [
      "You're probably the group hugger",
      "Long-distance relationships are extra hard for you",
      "You touch people's arm when talking to them",
      "Sitting next to someone > sitting across from them"
    ],
    tips: "Tell your people: You need physical affection to feel connected. Not everyone is touchy - communicate your needs clearly!",
    color: "from-red-400 to-pink-500",
    barColor: "bg-red-500",
    bgLight: "bg-red-50",
    howToLove: [
      "Initiate hugs, don't wait for them to ask",
      "Sit close, offer your hand, be physically available",
      "A random touch on the shoulder says 'I see you'",
      "Celebrate with high-fives, hugs, or fist bumps",
      "Comfort them physically when they're sad - sometimes just hold them"
    ],
    selfLove: "Invest in cozy textures, warm baths, self-massage. Your body needs comfort even when others aren't around.",
    bridgeTips: {
      wordsOfAffirmation: "While being close, tell them how safe they make you feel.",
      qualityTime: "Plan activities that involve closeness - cooking together, watching movies side by side.",
      actsOfService: "Show care through physical gestures - a massage after a hard day, fixing their hair.",
      receivingGifts: "Give gifts that involve touch - soft blankets, cozy hoodies, matching bracelets."
    }
  },
  actsOfService: {
    name: "Acts of Service",
    shortName: "Service",
    icon: Sparkles,
    emoji: "\u2728",
    description: "Actions speak louder than words. When someone helps without being asked or makes your life easier, that's true love to you.",
    traits: [
      "You notice when someone does small things for you",
      "You probably also show love by helping others",
      "Empty promises frustrate you more than most",
      "You value reliability and follow-through"
    ],
    tips: "Tell your people: Helping you out means everything. Be specific about what would be helpful - people can't read minds!",
    color: "from-amber-400 to-orange-500",
    barColor: "bg-amber-500",
    bgLight: "bg-amber-50",
    howToLove: [
      "Notice what stresses them and handle it before they ask",
      "Follow through on promises - reliability IS love to them",
      "Help with daily tasks without making it a big deal",
      "Learn their routine and find ways to make it easier",
      "Ask 'What can I take off your plate today?'"
    ],
    selfLove: "Automate what drains you. Ask for help without guilt. Do one nice thing for yourself daily - you deserve your own service.",
    bridgeTips: {
      wordsOfAffirmation: "After doing something for them, tell them why you wanted to help.",
      qualityTime: "Do tasks together - errands become quality time when you're a team.",
      physicalTouch: "Pair acts of service with physical comfort - bring them tea and a blanket.",
      receivingGifts: "Gift practical things they need but won't buy themselves."
    }
  },
  receivingGifts: {
    name: "Receiving Gifts",
    shortName: "Gifts",
    icon: Gift,
    emoji: "\u{1F381}",
    description: "It's not about materialism - it's about thoughtfulness. A gift shows someone was thinking of you, and that means everything.",
    traits: [
      "You keep every meaningful gift forever",
      "Homemade/thoughtful > expensive every time",
      "You notice when someone forgets occasions",
      "You probably also love giving gifts to others"
    ],
    tips: "Tell your people: Thoughtful tokens matter to you. It's about the gesture, not the price tag - help them understand this!",
    color: "from-emerald-400 to-teal-500",
    barColor: "bg-emerald-500",
    bgLight: "bg-emerald-50",
    howToLove: [
      "Remember what they mention wanting - bring it later as a surprise",
      "It's about thoughtfulness, not price - a $2 item they love > $200 generic gift",
      "Don't forget important dates - set reminders if you need to",
      "Pick up small things that remind you of them",
      "Wrap it nicely - the presentation shows you cared"
    ],
    selfLove: "Treat yourself without guilt. Buy the little thing that makes you smile. You don't need a reason to gift yourself joy.",
    bridgeTips: {
      wordsOfAffirmation: "Include a heartfelt card or message with every gift.",
      qualityTime: "Gift experiences - tickets to something you'll do together.",
      physicalTouch: "Give gifts that bring closeness - a blanket to share, matching jewelry.",
      actsOfService: "Gift things that make their life easier - practical thoughtfulness."
    }
  }
};

const compatibilityData = {
  same: { score: 95, message: "You speak the exact same love language! You'll naturally understand each other's needs. Just make sure you don't both wait for the other to go first." },
  wordsOfAffirmation_qualityTime: { score: 78, message: "Great combo! Quality Time creates space for Words of Affirmation to flourish. Make sure to be present AND verbal about your feelings." },
  wordsOfAffirmation_physicalTouch: { score: 72, message: "Words meet touch - pair verbal affirmations with physical closeness for the ultimate connection. Say what you feel while you're close." },
  wordsOfAffirmation_actsOfService: { score: 70, message: "One speaks, one does. The key? The Acts person should verbalize WHY they help, and the Words person should notice the actions as love." },
  wordsOfAffirmation_receivingGifts: { score: 75, message: "Notes + gifts = magic. Always include heartfelt messages with gifts, and recognize that a thoughtful present IS them saying they care." },
  qualityTime_physicalTouch: { score: 88, message: "Amazing match! Being together AND being close? You both crave presence. Movie nights, walks, cooking together - you'll thrive." },
  qualityTime_actsOfService: { score: 74, message: "One wants presence, one wants action. Solution: do things TOGETHER. Errands become dates, chores become bonding time." },
  qualityTime_receivingGifts: { score: 72, message: "Gift experiences, not just things! Concert tickets, road trips, adventure days. The gift IS the quality time." },
  physicalTouch_actsOfService: { score: 68, message: "Different wavelengths, but bridgeable. Acts of Service person: add physical comfort (bring tea AND a hug). Touch person: help out to show you care." },
  physicalTouch_receivingGifts: { score: 70, message: "Give gifts that involve closeness - matching hoodies, a cozy blanket, couples experiences. The gift should bring you physically together." },
  actsOfService_receivingGifts: { score: 76, message: "Both are tangible expressions of love! Gift practical things they need, and recognize that thoughtful help IS a gift." }
};

const questions = [
  {
    q: "Your crush finally texts you back after hours. What makes you feel most loved?",
    options: [
      { text: "They wrote a whole paragraph about how much they missed talking to you", lang: "wordsOfAffirmation" },
      { text: "They suggest hanging out this weekend, just the two of you", lang: "qualityTime" },
      { text: "They send a cute selfie with a heart emoji", lang: "physicalTouch" },
      { text: "They remembered you had a test and ask how it went", lang: "actsOfService" },
      { text: "They share a song that reminded them of you", lang: "receivingGifts" }
    ]
  },
  {
    q: "It's your birthday. What would mean the world to you?",
    options: [
      { text: "A heartfelt post about you on their story/feed", lang: "wordsOfAffirmation" },
      { text: "They clear their whole day to spend it with you", lang: "qualityTime" },
      { text: "Lots of hugs and physical celebration", lang: "physicalTouch" },
      { text: "They organize a surprise party for you", lang: "actsOfService" },
      { text: "A thoughtful gift that shows they really know you", lang: "receivingGifts" }
    ]
  },
  {
    q: "You're stressed about finals/work. What helps most?",
    options: [
      { text: "Someone telling you you're capable and will do great", lang: "wordsOfAffirmation" },
      { text: "A friend dropping everything to have a study/vent session", lang: "qualityTime" },
      { text: "A long hug or someone holding your hand", lang: "physicalTouch" },
      { text: "Someone bringing you coffee/snacks without asking", lang: "actsOfService" },
      { text: "A care package with your favorite things", lang: "receivingGifts" }
    ]
  },
  {
    q: "Your best friend did something that hurt you. How do you want them to apologize?",
    options: [
      { text: "A sincere message explaining they're sorry and why you matter", lang: "wordsOfAffirmation" },
      { text: "Ask to talk it out in person over coffee", lang: "qualityTime" },
      { text: "A genuine apology hug and physical reassurance", lang: "physicalTouch" },
      { text: "They make an effort to fix what they did wrong", lang: "actsOfService" },
      { text: "They get you something small as a peace offering", lang: "receivingGifts" }
    ]
  },
  {
    q: "Long distance relationship vibes - what keeps the connection strong?",
    options: [
      { text: "Daily 'good morning' texts and voice notes", lang: "wordsOfAffirmation" },
      { text: "Long FaceTime dates watching movies together", lang: "qualityTime" },
      { text: "Planning when you'll see each other next to hug it out", lang: "physicalTouch" },
      { text: "They learn your schedule and check in at important times", lang: "actsOfService" },
      { text: "Random care packages or food deliveries to your door", lang: "receivingGifts" }
    ]
  },
  {
    q: "Perfect Friday night with your person?",
    options: [
      { text: "Deep conversations about life, dreams, and everything", lang: "wordsOfAffirmation" },
      { text: "No phones, just vibing together doing whatever", lang: "qualityTime" },
      { text: "Cuddling while watching Netflix", lang: "physicalTouch" },
      { text: "They cook your favorite meal for you", lang: "actsOfService" },
      { text: "They picked up that thing you mentioned wanting weeks ago", lang: "receivingGifts" }
    ]
  },
  {
    q: "You accomplished something big. What reaction means most?",
    options: [
      { text: "They hype you up and tell everyone how proud they are", lang: "wordsOfAffirmation" },
      { text: "They take you out to celebrate, making time for just you", lang: "qualityTime" },
      { text: "The biggest congratulations hug ever", lang: "physicalTouch" },
      { text: "They help you with the next steps without you asking", lang: "actsOfService" },
      { text: "A congratulations gift that acknowledges your achievement", lang: "receivingGifts" }
    ]
  },
  {
    q: "What's your favorite type of surprise?",
    options: [
      { text: "A handwritten note telling you why you're special", lang: "wordsOfAffirmation" },
      { text: "They show up unannounced to hang out", lang: "qualityTime" },
      { text: "Unexpected hugs from behind", lang: "physicalTouch" },
      { text: "They did that annoying task you've been putting off", lang: "actsOfService" },
      { text: "A random 'just because' present", lang: "receivingGifts" }
    ]
  },
  {
    q: "What makes you feel most secure in a relationship?",
    options: [
      { text: "Constant reassurance that they care about you", lang: "wordsOfAffirmation" },
      { text: "They make you a priority and protect your time together", lang: "qualityTime" },
      { text: "Physical affection - hand holding, hugs, being close", lang: "physicalTouch" },
      { text: "They remember little details and take care of things", lang: "actsOfService" },
      { text: "They give you meaningful things that show they think of you", lang: "receivingGifts" }
    ]
  },
  {
    q: "You're having a terrible day. What cheers you up?",
    options: [
      { text: "Someone telling you everything will be okay", lang: "wordsOfAffirmation" },
      { text: "Having someone sit with you, even in silence", lang: "qualityTime" },
      { text: "A comforting hug that lasts as long as you need", lang: "physicalTouch" },
      { text: "Someone taking care of your responsibilities so you can rest", lang: "actsOfService" },
      { text: "Your comfort food/item showing up at your door", lang: "receivingGifts" }
    ]
  }
];

const tabs = [
  { id: 'results', label: 'My Results', emoji: '\u{1F496}', icon: Heart },
  { id: 'breakdown', label: 'Breakdown', emoji: '\u{1F4CA}', icon: BarChart3 },
  { id: 'compatibility', label: 'Compatibility', emoji: '\u{1F91D}', icon: Handshake },
  { id: 'tips', label: 'Tips', emoji: '\u{1F4A1}', icon: Lightbulb },
  { id: 'share', label: 'Share Card', emoji: '\u{1F4F1}', icon: Share2 },
];

function getCompatibility(lang1, lang2) {
  if (lang1 === lang2) return compatibilityData.same;
  const key1 = `${lang1}_${lang2}`;
  const key2 = `${lang2}_${lang1}`;
  return compatibilityData[key1] || compatibilityData[key2];
}

const LoveLanguageQuiz = () => {
  const [currentScreen, setCurrentScreen] = useState('welcome');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [activeTab, setActiveTab] = useState('results');
  const [partnerLanguage, setPartnerLanguage] = useState(null);
  const shareCardRef = useRef(null);
  const [scores, setScores] = useState({
    wordsOfAffirmation: 0,
    qualityTime: 0,
    physicalTouch: 0,
    actsOfService: 0,
    receivingGifts: 0
  });

  const handleAnswer = (language) => {
    setScores(prev => ({
      ...prev,
      [language]: prev[language] + 1
    }));
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setCurrentScreen('results');
    }
  };

  const getResults = () => {
    const sortedScores = Object.entries(scores).sort(([, a], [, b]) => b - a);
    const topLanguage = sortedScores[0][0];
    const topScore = sortedScores[0][1];
    const secondLanguage = sortedScores[1][0];
    const secondScore = sortedScores[1][1];
    return {
      primary: { language: topLanguage, score: topScore },
      secondary: topScore - secondScore <= 2 ? { language: secondLanguage, score: secondScore } : null,
      sorted: sortedScores
    };
  };

  const restart = () => {
    setCurrentScreen('welcome');
    setCurrentQuestion(0);
    setActiveTab('results');
    setPartnerLanguage(null);
    setScores({ wordsOfAffirmation: 0, qualityTime: 0, physicalTouch: 0, actsOfService: 0, receivingGifts: 0 });
  };

  // ─── Welcome Screen ───
  if (currentScreen === 'welcome') {
    return (
      <div className="min-h-dvh bg-gradient-to-br from-rose-50 via-pink-50 to-red-50 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full">
          <div className="text-center space-y-6 animate-fadeIn">
            <div className="inline-block animate-bounce">
              <Heart className="w-16 h-16 sm:w-20 sm:h-20 text-rose-500 fill-rose-500" />
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 font-display">
              What's Your Love Language?
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-xl mx-auto leading-relaxed font-sans">
              Discover how you give and receive love. No cap, this quiz gets you in just 10 questions.
            </p>
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-5 sm:p-6 border border-rose-200/50 max-w-md mx-auto">
              <p className="text-sm text-gray-700 mb-4 font-sans">The 5 Love Languages:</p>
              <div className="flex flex-wrap gap-2 justify-center">
                {Object.values(loveLanguages).map(l => (
                  <span key={l.shortName} className={`px-3 py-1 ${l.bgLight} rounded-full text-xs font-medium text-gray-700`}>
                    {l.emoji} {l.shortName}
                  </span>
                ))}
              </div>
            </div>
            <button
              onClick={() => setCurrentScreen('quiz')}
              className="px-8 py-4 bg-gradient-to-r from-rose-500 to-pink-600 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl active:scale-95 hover:scale-105 transform transition-all duration-200 font-sans"
            >
              Start the Quiz {"\u2728"}
            </button>
          </div>
        </div>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@400;500;600;700&display=swap');
          @keyframes fadeIn { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
          .animate-fadeIn { animation: fadeIn 0.6s ease-out; }
        `}</style>
      </div>
    );
  }

  // ─── Quiz Screen ───
  if (currentScreen === 'quiz') {
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    return (
      <div className="min-h-dvh bg-gradient-to-br from-rose-50 via-pink-50 to-red-50 flex items-center justify-center p-4">
        <div className="max-w-3xl w-full">
          <div className="mb-6 sm:mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-600 font-sans">Question {currentQuestion + 1} of {questions.length}</span>
              <span className="text-sm font-medium text-gray-600 font-sans">{Math.round(progress)}%</span>
            </div>
            <div className="h-2 bg-white/50 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-rose-500 to-pink-600 transition-all duration-500 ease-out" style={{ width: `${progress}%` }} />
            </div>
          </div>
          <div key={currentQuestion} className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 sm:p-8 md:p-10 shadow-xl border border-rose-200/50 animate-slideIn">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-6 sm:mb-8 leading-snug font-display">
              {questions[currentQuestion].q}
            </h2>
            <div className="space-y-3">
              {questions[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(option.lang)}
                  className="w-full text-left p-4 sm:p-5 rounded-xl bg-gradient-to-r from-white to-rose-50/30 border-2 border-rose-200/50 hover:border-rose-400 hover:shadow-md active:scale-[0.98] transform hover:scale-[1.02] transition-all duration-200 group font-sans"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 border-rose-300 group-hover:border-rose-500 group-hover:bg-rose-500 transition-all duration-200 mt-0.5" />
                    <span className="text-sm sm:text-base text-gray-700 group-hover:text-gray-900 font-medium leading-relaxed">{option.text}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
        <style>{`
          @keyframes slideIn { from { opacity:0; transform:translateX(20px); } to { opacity:1; transform:translateX(0); } }
          .animate-slideIn { animation: slideIn 0.4s ease-out; }
        `}</style>
      </div>
    );
  }

  // ─── Results Screen ───
  if (currentScreen === 'results') {
    const results = getResults();
    const primaryLang = loveLanguages[results.primary.language];
    const secondaryLang = results.secondary ? loveLanguages[results.secondary.language] : null;
    const PrimaryIcon = primaryLang.icon;
    const totalAnswers = questions.length;

    const renderTabContent = () => {
      switch (activeTab) {
        // ── My Results Tab ──
        case 'results':
          return (
            <div className="space-y-6 animate-fadeIn">
              <div className={`bg-gradient-to-br ${primaryLang.color} rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl text-white`}>
                <div className="flex items-center gap-3 sm:gap-4 mb-6">
                  <PrimaryIcon className="w-8 h-8 sm:w-12 sm:h-12" />
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-display">{primaryLang.name}</h2>
                </div>
                <p className="text-base sm:text-lg md:text-xl mb-6 leading-relaxed opacity-95 font-sans">{primaryLang.description}</p>
                <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-5 sm:p-6 space-y-3">
                  <h3 className="font-bold text-base sm:text-lg mb-4 font-sans">That's so you:</h3>
                  {primaryLang.traits.map((trait, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span className="text-lg sm:text-xl flex-shrink-0">{"\u2713"}</span>
                      <span className="text-sm sm:text-base opacity-95 font-sans">{trait}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 sm:p-5 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
                  <p className="text-sm sm:text-base leading-relaxed font-sans"><strong>Pro tip:</strong> {primaryLang.tips}</p>
                </div>
              </div>
              {secondaryLang && (
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 sm:p-6 shadow-lg border border-rose-200/50">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 font-display">Runner-up: {secondaryLang.name} {secondaryLang.emoji}</h3>
                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-sans">{secondaryLang.description}</p>
                </div>
              )}
            </div>
          );

        // ── Breakdown Tab ──
        case 'breakdown':
          return (
            <div className="space-y-4 animate-fadeIn">
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 sm:p-8 shadow-xl border border-rose-200/50">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 font-display">Your Full Profile</h2>
                <p className="text-sm text-gray-500 mb-6 font-sans">How you scored across all 5 love languages</p>
                <div className="space-y-5">
                  {results.sorted.map(([key, score], i) => {
                    const lang = loveLanguages[key];
                    const percentage = totalAnswers > 0 ? Math.round((score / totalAnswers) * 100) : 0;
                    const Icon = lang.icon;
                    return (
                      <div key={key}>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
                            <span className="text-sm sm:text-base font-semibold text-gray-800 font-sans">{lang.name}</span>
                            {i === 0 && <span className="text-xs bg-rose-100 text-rose-600 px-2 py-0.5 rounded-full font-medium">#1</span>}
                          </div>
                          <span className="text-sm font-bold text-gray-700 font-sans">{score}/{totalAnswers} ({percentage}%)</span>
                        </div>
                        <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${lang.barColor} rounded-full transition-all duration-700 ease-out`}
                            style={{ width: `${percentage}%`, transitionDelay: `${i * 100}ms` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 sm:p-6 shadow-lg border border-rose-200/50">
                <p className="text-sm text-gray-600 font-sans leading-relaxed">
                  {results.sorted[0][1] === results.sorted[1][1]
                    ? `You're bilingual in love! ${loveLanguages[results.sorted[0][0]].name} and ${loveLanguages[results.sorted[1][0]].name} are equally important to you.`
                    : results.sorted[0][1] - results.sorted[1][1] === 1
                    ? `Your top two languages are very close! You value both ${loveLanguages[results.sorted[0][0]].name} and ${loveLanguages[results.sorted[1][0]].name} highly.`
                    : `${loveLanguages[results.sorted[0][0]].name} is clearly your dominant love language, scoring ${results.sorted[0][1] - results.sorted[1][1]} points above your second.`
                  }
                </p>
              </div>
            </div>
          );

        // ── Compatibility Tab ──
        case 'compatibility':
          return (
            <div className="space-y-4 animate-fadeIn">
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 sm:p-8 shadow-xl border border-rose-200/50">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 font-display">Compatibility Check</h2>
                <p className="text-sm text-gray-500 mb-6 font-sans">Select their love language to see how you match</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {Object.entries(loveLanguages).map(([key, lang]) => {
                    const Icon = lang.icon;
                    const isSelected = partnerLanguage === key;
                    return (
                      <button
                        key={key}
                        onClick={() => setPartnerLanguage(key)}
                        className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-200 font-sans text-left
                          ${isSelected
                            ? 'border-rose-500 bg-rose-50 shadow-md scale-[1.02]'
                            : 'border-gray-200 bg-white hover:border-rose-300 hover:bg-rose-50/50'
                          }`}
                      >
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-br ${lang.color} text-white`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="text-sm font-semibold text-gray-800 block">{lang.name}</span>
                          <span className="text-xs text-gray-500">{lang.emoji}</span>
                        </div>
                        {isSelected && <ChevronRight className="w-5 h-5 text-rose-500 ml-auto" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {partnerLanguage && (() => {
                const compat = getCompatibility(results.primary.language, partnerLanguage);
                const partnerLang = loveLanguages[partnerLanguage];
                const PartnerIcon = partnerLang.icon;
                const bridgeTip = results.primary.language !== partnerLanguage
                  ? primaryLang.bridgeTips[partnerLanguage]
                  : null;
                return (
                  <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 sm:p-8 shadow-xl border border-rose-200/50 animate-fadeIn">
                    <div className="flex items-center justify-center gap-3 mb-6">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center bg-gradient-to-br ${primaryLang.color} text-white`}>
                        <PrimaryIcon className="w-6 h-6" />
                      </div>
                      <Heart className="w-6 h-6 text-rose-400 fill-rose-400" />
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center bg-gradient-to-br ${partnerLang.color} text-white`}>
                        <PartnerIcon className="w-6 h-6" />
                      </div>
                    </div>

                    <div className="text-center mb-6">
                      <div className="text-4xl sm:text-5xl font-bold text-gray-900 font-display mb-1">{compat.score}</div>
                      <div className="text-sm text-gray-500 font-sans">out of 100</div>
                      <div className="mt-3 h-3 bg-gray-100 rounded-full overflow-hidden max-w-xs mx-auto">
                        <div
                          className="h-full bg-gradient-to-r from-rose-500 to-pink-600 rounded-full transition-all duration-1000 ease-out"
                          style={{ width: `${compat.score}%` }}
                        />
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-sans mb-4">{compat.message}</p>

                    {bridgeTip && (
                      <div className="p-4 bg-rose-50 rounded-xl border border-rose-200/50">
                        <p className="text-sm text-gray-700 font-sans">
                          <strong className="text-rose-600">Bridge tip:</strong> {bridgeTip}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>
          );

        // ── Tips Tab ──
        case 'tips':
          return (
            <div className="space-y-4 animate-fadeIn">
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 sm:p-8 shadow-xl border border-rose-200/50">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 font-display">
                  How to Love a {primaryLang.shortName} Person {primaryLang.emoji}
                </h2>
                <p className="text-sm text-gray-500 mb-6 font-sans">Share this with your people</p>
                <div className="space-y-3">
                  {primaryLang.howToLove.map((tip, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-rose-50/50">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-rose-500 to-pink-600 text-white text-xs flex items-center justify-center font-bold">{i + 1}</span>
                      <span className="text-sm sm:text-base text-gray-700 font-sans leading-relaxed">{tip}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 sm:p-8 shadow-xl border border-rose-200/50">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 font-display">
                  Navigating Different Languages
                </h2>
                <p className="text-sm text-gray-500 mb-6 font-sans">When your person speaks a different love language</p>
                <div className="space-y-3">
                  {Object.entries(primaryLang.bridgeTips).map(([key, tip]) => {
                    const otherLang = loveLanguages[key];
                    const Icon = otherLang.icon;
                    return (
                      <div key={key} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50">
                        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-gradient-to-br ${otherLang.color} text-white`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="text-xs font-semibold text-gray-500 font-sans uppercase tracking-wide">{otherLang.name}</span>
                          <p className="text-sm text-gray-700 font-sans leading-relaxed mt-0.5">{tip}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className={`bg-gradient-to-br ${primaryLang.color} rounded-2xl p-6 sm:p-8 shadow-xl text-white`}>
                <h3 className="text-lg sm:text-xl font-bold mb-3 font-display">Self-Love Reminder {"\u{1F496}"}</h3>
                <p className="text-sm sm:text-base leading-relaxed opacity-95 font-sans">{primaryLang.selfLove}</p>
              </div>
            </div>
          );

        // ── Share Card Tab ──
        case 'share':
          return (
            <div className="space-y-4 animate-fadeIn">
              <div ref={shareCardRef} className={`bg-gradient-to-br ${primaryLang.color} rounded-3xl p-6 sm:p-8 shadow-2xl text-white aspect-square sm:aspect-[4/5] flex flex-col justify-between max-w-sm mx-auto`}>
                <div>
                  <p className="text-xs sm:text-sm opacity-80 font-sans uppercase tracking-widest mb-1">My Love Language Is</p>
                  <h2 className="text-3xl sm:text-4xl font-bold font-display leading-tight">{primaryLang.name}</h2>
                  <p className="text-4xl sm:text-5xl mt-2">{primaryLang.emoji}</p>
                </div>

                <div className="space-y-2">
                  <p className="text-xs opacity-70 font-sans uppercase tracking-wide mb-2">My Top 3</p>
                  {results.sorted.slice(0, 3).map(([key, score], i) => {
                    const lang = loveLanguages[key];
                    const pct = Math.round((score / totalAnswers) * 100);
                    return (
                      <div key={key} className="flex items-center gap-2">
                        <span className="text-sm">{lang.emoji}</span>
                        <span className="text-xs sm:text-sm font-semibold font-sans flex-1">{lang.shortName}</span>
                        <div className="w-20 sm:w-24 h-2 bg-white/20 rounded-full overflow-hidden">
                          <div className="h-full bg-white/80 rounded-full" style={{ width: `${pct}%` }} />
                        </div>
                        <span className="text-xs font-bold w-8 text-right font-sans">{pct}%</span>
                      </div>
                    );
                  })}
                </div>

                <div className="text-center">
                  <p className="text-[10px] sm:text-xs opacity-60 font-sans">LoveLingo</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-sm mx-auto">
                <button
                  onClick={() => {
                    const url = window.location.origin;
                    const text = `My love language is ${primaryLang.name}! ${primaryLang.emoji}\n\nMy top 3:\n${results.sorted.slice(0, 3).map(([k, s]) => `${loveLanguages[k].emoji} ${loveLanguages[k].name}: ${Math.round((s / totalAnswers) * 100)}%`).join('\n')}\n\nFind out yours: ${url}`;
                    if (navigator.share) {
                      navigator.share({ text, url });
                    } else {
                      navigator.clipboard.writeText(text);
                      alert('Copied to clipboard! Paste it anywhere.');
                    }
                  }}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-rose-500 to-pink-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl active:scale-95 hover:scale-105 transform transition-all duration-200 font-sans text-sm"
                >
                  Share Results
                </button>
                <button
                  onClick={() => {
                    const url = window.location.origin;
                    const text = `My love language is ${primaryLang.name}! ${primaryLang.emoji} Find out yours: ${url}`;
                    navigator.clipboard.writeText(text);
                    alert('Copied to clipboard!');
                  }}
                  className="flex-1 px-6 py-3 bg-white text-rose-600 border-2 border-rose-300 rounded-xl font-semibold hover:bg-rose-50 active:scale-95 transform transition-all duration-200 font-sans text-sm"
                >
                  Copy Text
                </button>
              </div>
              <p className="text-center text-xs text-gray-500 font-sans">Screenshot the card above to share on your story!</p>
            </div>
          );

        default:
          return null;
      }
    };

    return (
      <div className="min-h-dvh bg-gradient-to-br from-rose-50 via-pink-50 to-red-50 p-4 py-6 sm:py-8">
        <div className="max-w-3xl mx-auto space-y-6 animate-fadeIn">
          {/* Header */}
          <div className="text-center space-y-3">
            <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-r from-rose-500 to-pink-600">
              <span className="text-2xl sm:text-3xl">{primaryLang.emoji}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 font-display">Your Love Language</h1>
            <p className="text-sm sm:text-base text-gray-600 font-sans">{primaryLang.name} {primaryLang.emoji}</p>
          </div>

          {/* Tab Navigation */}
          <div className="overflow-x-auto -mx-4 px-4 scrollbar-hide">
            <div className="flex gap-1.5 min-w-max bg-white/60 backdrop-blur-sm rounded-2xl p-1.5 border border-rose-200/50 shadow-sm">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 px-3 sm:px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 font-sans whitespace-nowrap
                    ${activeTab === tab.id
                      ? 'bg-gradient-to-r from-rose-500 to-pink-600 text-white shadow-md'
                      : 'text-gray-600 hover:bg-white/80 hover:text-gray-900'
                    }`}
                >
                  <span className="text-sm">{tab.emoji}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          {renderTabContent()}

          {/* Footer Actions */}
          <div className="text-center pt-2 pb-4">
            <button
              onClick={restart}
              className="px-6 py-3 bg-white text-rose-600 border-2 border-rose-300 rounded-xl font-semibold hover:bg-rose-50 active:scale-95 transform transition-all duration-200 font-sans text-sm"
            >
              Take Quiz Again
            </button>
          </div>
        </div>

        <style>{`
          @keyframes fadeIn { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
          .animate-fadeIn { animation: fadeIn 0.5s ease-out; }
          .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
          .scrollbar-hide::-webkit-scrollbar { display: none; }
        `}</style>
      </div>
    );
  }
};

export default LoveLanguageQuiz;
