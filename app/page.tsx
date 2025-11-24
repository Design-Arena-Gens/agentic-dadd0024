'use client';

import { useState } from 'react';

interface Question {
  id: number;
  question: string;
  options: {
    label: string;
    text: string;
    analysis: string;
    type: 'emotional' | 'natural' | 'mathematical' | 'aesthetic';
  }[];
}

const questions: Question[] = [
  {
    id: 1,
    question: "When you see a stranger's face, what captures your attention first?",
    options: [
      {
        label: "A",
        text: "Their smile and warmth in their eyes",
        analysis: "You prioritize emotional connection and expressiveness. Your brain's mirror neurons activate strongly, making you naturally attuned to emotional cues in faces.",
        type: "emotional"
      },
      {
        label: "B",
        text: "The overall health and vitality they radiate",
        analysis: "You assess beauty through evolutionary fitness markers. Your perception is grounded in biological indicators of health and genetic quality.",
        type: "natural"
      },
      {
        label: "C",
        text: "Facial symmetry and proportional features",
        analysis: "You evaluate beauty through structural patterns and mathematical relationships. Your visual cortex seeks balance and geometric harmony.",
        type: "mathematical"
      },
      {
        label: "D",
        text: "Unique or striking features that stand out",
        analysis: "You value distinctiveness and artistic qualities. Your aesthetic sense prioritizes originality over conventional standards.",
        type: "aesthetic"
      }
    ]
  },
  {
    id: 2,
    question: "What makes a landscape beautiful to you?",
    options: [
      {
        label: "A",
        text: "The feeling it evokes—peace, nostalgia, or wonder",
        analysis: "Your perception is filtered through emotional memory and subjective experience. You create beauty through personal narrative.",
        type: "emotional"
      },
      {
        label: "B",
        text: "Natural elements like water, greenery, and open space",
        analysis: "You respond to environments that signal safety and resources—an innate preference shaped by evolutionary survival.",
        type: "natural"
      },
      {
        label: "C",
        text: "Balanced composition and visual harmony",
        analysis: "You appreciate scenery as visual architecture. Your brain finds satisfaction in compositional rules like the golden ratio.",
        type: "mathematical"
      },
      {
        label: "D",
        text: "Dramatic contrasts or unusual elements",
        analysis: "You seek visual stimulation through novelty and intensity. Your aesthetic pleasure comes from breaking expectations.",
        type: "aesthetic"
      }
    ]
  },
  {
    id: 3,
    question: "When choosing clothing, what matters most?",
    options: [
      {
        label: "A",
        text: "How it makes you feel emotionally",
        analysis: "You dress for internal psychological states. Clothing is an extension of your emotional identity and mood regulation.",
        type: "emotional"
      },
      {
        label: "B",
        text: "Comfort, practicality, and natural fabrics",
        analysis: "You prioritize functional beauty—what feels right on your body and aligns with natural human needs.",
        type: "natural"
      },
      {
        label: "C",
        text: "How the cut and proportions flatter your body",
        analysis: "You understand beauty through spatial relationships and geometric optimization of your physical form.",
        type: "mathematical"
      },
      {
        label: "D",
        text: "Bold design, color, or artistic expression",
        analysis: "You use fashion as an art medium. Your choices reflect a desire for self-expression through visual impact.",
        type: "aesthetic"
      }
    ]
  },
  {
    id: 4,
    question: "What draws you to a piece of art?",
    options: [
      {
        label: "A",
        text: "The story or emotion it conveys",
        analysis: "You experience art through empathic resonance. Your limbic system seeks emotional narrative and human connection.",
        type: "emotional"
      },
      {
        label: "B",
        text: "Realistic depiction of nature or people",
        analysis: "You value authenticity and recognition. Your brain rewards accurate representation of the natural world.",
        type: "natural"
      },
      {
        label: "C",
        text: "Technical skill and precision",
        analysis: "You appreciate mastery and execution. Beauty lies in the perfection of craft and control over medium.",
        type: "mathematical"
      },
      {
        label: "D",
        text: "Innovation and creative vision",
        analysis: "You're stimulated by originality and conceptual depth. Your aesthetic pleasure comes from intellectual surprise.",
        type: "aesthetic"
      }
    ]
  },
  {
    id: 5,
    question: "How do you judge if someone is attractive?",
    options: [
      {
        label: "A",
        text: "Their charisma and how they make others feel",
        analysis: "You perceive beauty through social dynamics and emotional impact. Attractiveness is about interpersonal energy.",
        type: "emotional"
      },
      {
        label: "B",
        text: "Physical fitness and signs of good health",
        analysis: "Your attraction mechanisms are calibrated to biological markers—clear skin, vitality, and reproductive fitness.",
        type: "natural"
      },
      {
        label: "C",
        text: "Facial harmony and body proportions",
        analysis: "You unconsciously calculate ratios and symmetry. Your brain uses mathematical templates to assess beauty.",
        type: "mathematical"
      },
      {
        label: "D",
        text: "Personal style and distinctive presence",
        analysis: "You're drawn to individuality and self-presentation. Beauty is about curated identity and aesthetic coherence.",
        type: "aesthetic"
      }
    ]
  },
  {
    id: 6,
    question: "What type of space do you find most beautiful?",
    options: [
      {
        label: "A",
        text: "A cozy space filled with memories and warmth",
        analysis: "You beautify spaces through emotional attachment. Your environment reflects psychological comfort and belonging.",
        type: "emotional"
      },
      {
        label: "B",
        text: "A space with natural light and organic materials",
        analysis: "You need biophilic design—environments that connect you to nature and natural rhythms.",
        type: "natural"
      },
      {
        label: "C",
        text: "A well-organized, balanced, and clean space",
        analysis: "You experience beauty through order and spatial efficiency. Visual clutter creates cognitive dissonance.",
        type: "mathematical"
      },
      {
        label: "D",
        text: "A space with bold design and artistic details",
        analysis: "You want environments that stimulate and inspire. Beauty requires visual interest and creative expression.",
        type: "aesthetic"
      }
    ]
  },
  {
    id: 7,
    question: "What makes a voice pleasant to you?",
    options: [
      {
        label: "A",
        text: "Warmth and kindness in the tone",
        analysis: "You process vocal beauty through emotional prosody. Your auditory cortex is tuned to affective qualities.",
        type: "emotional"
      },
      {
        label: "B",
        text: "Natural pitch and healthy resonance",
        analysis: "You respond to vocal characteristics that signal biological quality—breath control, vocal health, and natural timbre.",
        type: "natural"
      },
      {
        label: "C",
        text: "Clear articulation and consistent rhythm",
        analysis: "You appreciate vocal precision and control. Beauty in sound comes from technical mastery and pattern regularity.",
        type: "mathematical"
      },
      {
        label: "D",
        text: "Unique quality or expressive range",
        analysis: "You value vocal distinctiveness and artistic use of sound. Interesting voices hold aesthetic value beyond pleasantness.",
        type: "aesthetic"
      }
    ]
  },
  {
    id: 8,
    question: "When you look at flowers, what makes them beautiful?",
    options: [
      {
        label: "A",
        text: "The feelings they evoke or memories attached",
        analysis: "Flowers trigger emotional associations and symbolic meaning. Their beauty is inseparable from personal experience.",
        type: "emotional"
      },
      {
        label: "B",
        text: "Fresh blooms and natural fragrance",
        analysis: "You appreciate flowers through sensory authenticity—the tangible markers of living, thriving organisms.",
        type: "natural"
      },
      {
        label: "C",
        text: "Symmetrical petals and balanced form",
        analysis: "You see the mathematical elegance in floral geometry—the spiral patterns and fractal repetition in nature.",
        type: "mathematical"
      },
      {
        label: "D",
        text: "Unusual colors or rare varieties",
        analysis: "You're drawn to botanical uniqueness and rarity. Beauty lies in what stands apart from the ordinary.",
        type: "aesthetic"
      }
    ]
  },
  {
    id: 9,
    question: "What makes a meal beautiful to you?",
    options: [
      {
        label: "A",
        text: "The love and care put into making it",
        analysis: "Food beauty is emotional nourishment. You taste intention and connection through what you consume.",
        type: "emotional"
      },
      {
        label: "B",
        text: "Fresh, natural ingredients and simplicity",
        analysis: "You value nutritional authenticity and purity. Beautiful food is unadulterated and close to its natural state.",
        type: "natural"
      },
      {
        label: "C",
        text: "Precise plating and visual balance",
        analysis: "You appreciate culinary geometry and portion harmony. Food is visual art governed by compositional principles.",
        type: "mathematical"
      },
      {
        label: "D",
        text: "Creative presentation and color contrast",
        analysis: "You experience food as edible art. Aesthetic innovation and visual drama enhance the dining experience.",
        type: "aesthetic"
      }
    ]
  },
  {
    id: 10,
    question: "How do you perceive beauty in aging?",
    options: [
      {
        label: "A",
        text: "The wisdom and depth in someone's eyes",
        analysis: "You find beauty in emotional maturity and lived experience. Age represents psychological richness.",
        type: "emotional"
      },
      {
        label: "B",
        text: "Graceful aging with maintained vitality",
        analysis: "You appreciate aging as a natural process when health is preserved. Beauty is sustained biological function.",
        type: "natural"
      },
      {
        label: "C",
        text: "Bone structure that remains defined",
        analysis: "You see how fundamental architecture persists over time. Underlying geometry transcends superficial changes.",
        type: "mathematical"
      },
      {
        label: "D",
        text: "Character and distinctive features that develop",
        analysis: "You value how time creates visual story. Aging is an aesthetic transformation that adds interest.",
        type: "aesthetic"
      }
    ]
  },
  {
    id: 11,
    question: "What makes a photograph beautiful?",
    options: [
      {
        label: "A",
        text: "The captured moment and its emotional weight",
        analysis: "You experience photography as frozen feeling. Images are portals to psychological states and human moments.",
        type: "emotional"
      },
      {
        label: "B",
        text: "Natural lighting and authentic subjects",
        analysis: "You prefer photography that documents reality without manipulation—beauty through truthful capture.",
        type: "natural"
      },
      {
        label: "C",
        text: "Strong composition and rule of thirds",
        analysis: "You evaluate images through structural principles. Beauty is achieved through calculated visual organization.",
        type: "mathematical"
      },
      {
        label: "D",
        text: "Artistic vision and creative editing",
        analysis: "You appreciate photography as interpretive art. The photographer's perspective creates aesthetic value.",
        type: "aesthetic"
      }
    ]
  },
  {
    id: 12,
    question: "When you hear music, what makes it beautiful?",
    options: [
      {
        label: "A",
        text: "The emotions it stirs in you",
        analysis: "Music is emotional language. Your limbic system responds to sonic affect and lyrical meaning.",
        type: "emotional"
      },
      {
        label: "B",
        text: "Natural instruments and acoustic sound",
        analysis: "You connect with music through organic sonic textures—sounds that exist in physical, non-digital space.",
        type: "natural"
      },
      {
        label: "C",
        text: "Complex harmonies and musical theory",
        analysis: "You appreciate music as mathematical relationships—intervals, time signatures, and structural composition.",
        type: "mathematical"
      },
      {
        label: "D",
        text: "Innovation and experimental sounds",
        analysis: "You seek sonic creativity and genre-breaking. Beautiful music challenges expectations and explores new territory.",
        type: "aesthetic"
      }
    ]
  },
  {
    id: 13,
    question: "What do you notice first about someone's hands?",
    options: [
      {
        label: "A",
        text: "How they gesture and express themselves",
        analysis: "Hands are emotional instruments. You read character and feeling through kinesthetic expression.",
        type: "emotional"
      },
      {
        label: "B",
        text: "Whether they're well-maintained and healthy",
        analysis: "You assess hands as health indicators—skin quality, nail condition, and signs of care or labor.",
        type: "natural"
      },
      {
        label: "C",
        text: "Finger length and proportional structure",
        analysis: "You observe the mathematical ratios in hand anatomy—digit proportions and skeletal symmetry.",
        type: "mathematical"
      },
      {
        label: "D",
        text: "Jewelry, nail art, or distinctive features",
        analysis: "You notice aesthetic choices and unique characteristics. Hands are canvases for self-expression.",
        type: "aesthetic"
      }
    ]
  },
  {
    id: 14,
    question: "How do you experience beauty in architecture?",
    options: [
      {
        label: "A",
        text: "The atmosphere and feeling of the space",
        analysis: "Architecture creates emotional containers. You experience buildings through psychological ambiance.",
        type: "emotional"
      },
      {
        label: "B",
        text: "Natural materials and environmental integration",
        analysis: "Beautiful buildings harmonize with their environment and use materials with honest, organic qualities.",
        type: "natural"
      },
      {
        label: "C",
        text: "Geometric precision and structural logic",
        analysis: "You see buildings as mathematical sculptures. Beauty emerges from structural integrity and proportional systems.",
        type: "mathematical"
      },
      {
        label: "D",
        text: "Bold design and artistic vision",
        analysis: "You value architecture as monumental art. Buildings should provoke, inspire, and push aesthetic boundaries.",
        type: "aesthetic"
      }
    ]
  },
  {
    id: 15,
    question: "What makes eyes beautiful to you?",
    options: [
      {
        label: "A",
        text: "The emotions and soul you see within them",
        analysis: "Eyes are windows to emotional states. You prioritize psychological transparency over physical features.",
        type: "emotional"
      },
      {
        label: "B",
        text: "Clear whites and healthy appearance",
        analysis: "You read eyes as health diagnostics—scleral clarity, pupil response, and vitality indicators.",
        type: "natural"
      },
      {
        label: "C",
        text: "Symmetry and proportional spacing",
        analysis: "You evaluate eye beauty through geometric relationships—interpupillary distance and facial thirds.",
        type: "mathematical"
      },
      {
        label: "D",
        text: "Striking color or unusual features",
        analysis: "You're captivated by rare eye characteristics—unusual pigmentation or distinctive qualities.",
        type: "aesthetic"
      }
    ]
  },
  {
    id: 16,
    question: "When you see a sunrise or sunset, what makes it beautiful?",
    options: [
      {
        label: "A",
        text: "The sense of peace or transition it brings",
        analysis: "You experience celestial events as emotional metaphors. Sky colors trigger introspection and existential feeling.",
        type: "emotional"
      },
      {
        label: "B",
        text: "The natural light spectrum and atmospheric clarity",
        analysis: "You appreciate the physics of light scattering and atmospheric conditions—beauty as natural phenomenon.",
        type: "natural"
      },
      {
        label: "C",
        text: "Symmetrical cloud formations and balanced composition",
        analysis: "You find beauty in meteorological geometry—the patterns and structures in atmospheric display.",
        type: "mathematical"
      },
      {
        label: "D",
        text: "Dramatic colors and unusual sky patterns",
        analysis: "You seek visual spectacle and intensity. Beautiful skies are theatrical and visually extraordinary.",
        type: "aesthetic"
      }
    ]
  },
  {
    id: 17,
    question: "What makes body movement beautiful?",
    options: [
      {
        label: "A",
        text: "The emotion and intention behind it",
        analysis: "Movement is embodied feeling. You read psychological states through kinesthetic expression and gesture.",
        type: "emotional"
      },
      {
        label: "B",
        text: "Natural, efficient, and healthy motion",
        analysis: "You appreciate biomechanical efficiency—movements that reflect proper function and physical wellbeing.",
        type: "natural"
      },
      {
        label: "C",
        text: "Precise technique and controlled form",
        analysis: "Beautiful movement is executed with technical mastery—controlled, repeatable, and geometrically sound.",
        type: "mathematical"
      },
      {
        label: "D",
        text: "Expressive choreography and creative flow",
        analysis: "You see movement as kinetic art. Beauty requires innovation, interpretation, and aesthetic intention.",
        type: "aesthetic"
      }
    ]
  },
  {
    id: 18,
    question: "How do you perceive beauty in texture?",
    options: [
      {
        label: "A",
        text: "How it makes you feel to touch it",
        analysis: "Texture is emotional through haptic memory. Your somatosensory cortex links touch to psychological comfort.",
        type: "emotional"
      },
      {
        label: "B",
        text: "Natural, organic, and unprocessed surfaces",
        analysis: "You prefer textures found in nature—wood grain, stone, fabric—over synthetic materials.",
        type: "natural"
      },
      {
        label: "C",
        text: "Uniform patterns and consistent repetition",
        analysis: "You find beauty in regular tactile patterns—predictable surfaces that satisfy pattern-recognition systems.",
        type: "mathematical"
      },
      {
        label: "D",
        text: "Unusual or contrasting tactile experiences",
        analysis: "You seek textural interest and surprise. Beauty comes from haptic novelty and unexpected sensations.",
        type: "aesthetic"
      }
    ]
  },
  {
    id: 19,
    question: "What makes a smile beautiful?",
    options: [
      {
        label: "A",
        text: "The genuine warmth and joy behind it",
        analysis: "You detect emotional authenticity through facial microexpressions. A Duchenne smile activates your social reward systems.",
        type: "emotional"
      },
      {
        label: "B",
        text: "Healthy teeth and natural lip shape",
        analysis: "You assess smiles through dental health and soft tissue quality—biological indicators of fitness and care.",
        type: "natural"
      },
      {
        label: "C",
        text: "Symmetrical teeth and balanced proportions",
        analysis: "You evaluate dental aesthetics through mathematical ratios—tooth size, gingival display, and facial symmetry.",
        type: "mathematical"
      },
      {
        label: "D",
        text: "Unique or distinctive qualities",
        analysis: "You appreciate character in smiles—imperfections or unusual features that create memorable aesthetic identity.",
        type: "aesthetic"
      }
    ]
  },
  {
    id: 20,
    question: "What draws you to a particular color?",
    options: [
      {
        label: "A",
        text: "The mood or memory it evokes",
        analysis: "Color is emotional coding. Your brain associates wavelengths with psychological states and autobiographical memories.",
        type: "emotional"
      },
      {
        label: "B",
        text: "Natural, earthy, and calming tones",
        analysis: "You prefer colors found in natural environments—hues that signal safety, resources, and biological familiarity.",
        type: "natural"
      },
      {
        label: "C",
        text: "Harmonious color combinations and balance",
        analysis: "You appreciate color through chromatic relationships—complementary schemes and value distribution.",
        type: "mathematical"
      },
      {
        label: "D",
        text: "Bold, saturated, or unexpected hues",
        analysis: "You seek chromatic drama and intensity. Beautiful color makes statements and challenges visual expectations.",
        type: "aesthetic"
      }
    ]
  }
];

interface PersonalityType {
  title: string;
  icon: string;
  description: string;
  traits: string[];
  perception: string;
}

const personalityTypes: Record<string, PersonalityType> = {
  emotional: {
    title: "The Emotional Viewer",
    icon: "💫",
    description: "You perceive beauty through feeling and connection. Your aesthetic experience is inseparable from emotional resonance.",
    traits: [
      "You prioritize empathy and emotional intelligence in perception",
      "Beauty is a felt experience rather than a visual calculation",
      "Your mirror neurons create strong empathic responses to faces and art",
      "You remember beauty through emotional memory and personal narrative"
    ],
    perception: "For you, beauty is not an objective quality—it's a relationship. You see the world through an emotional lens where meaning, warmth, and human connection transform ordinary things into extraordinary experiences. Your brain's limbic system is highly active in aesthetic judgment, making every beautiful thing a potential emotional event."
  },
  natural: {
    title: "The Natural Viewer",
    icon: "🌿",
    description: "You perceive beauty through evolutionary and biological filters. Your aesthetic sense is grounded in health, vitality, and natural harmony.",
    traits: [
      "You unconsciously assess fitness markers and health indicators",
      "Beauty aligns with what is authentic, organic, and unmanipulated",
      "Your preferences reflect evolutionary adaptations for survival",
      "You value sustainability and natural materials"
    ],
    perception: "Your perception is rooted in ancestral wisdom. You recognize beauty as your brain's reward system for identifying quality mates, safe environments, and nutritious resources. This isn't shallow—it's deeply human. You appreciate what is real, what functions well, and what exists in honest relationship with nature."
  },
  mathematical: {
    title: "The Mathematical Viewer",
    icon: "📐",
    description: "You perceive beauty through pattern, symmetry, and structural harmony. Your brain seeks geometric perfection and compositional balance.",
    traits: [
      "You evaluate beauty through ratios like the golden ratio and facial thirds",
      "Your visual cortex finds satisfaction in symmetry and pattern repetition",
      "You appreciate technical mastery and precision",
      "Order and organization create cognitive ease and aesthetic pleasure"
    ],
    perception: "For you, beauty is discoverable and measurable. You see the universe as fundamentally ordered, and aesthetic pleasure comes from recognizing these underlying structures. Your brain is tuned to detect mathematical relationships in faces, spaces, and art—finding satisfaction when visual information aligns with geometric ideals."
  },
  aesthetic: {
    title: "The Aesthetic Viewer",
    icon: "🎨",
    description: "You perceive beauty through creativity, originality, and artistic expression. Your sense of beauty values what is distinctive and innovative.",
    traits: [
      "You prioritize uniqueness and creative vision over conventional standards",
      "Your brain seeks novelty and visual stimulation",
      "You appreciate beauty as cultural and artistic construction",
      "Expression, interpretation, and individual style create aesthetic value"
    ],
    perception: "Beauty for you is an act of creation—something made, not found. You see aesthetic judgment as personal, cultural, and constantly evolving. You're drawn to what breaks rules, challenges expectations, and expresses vision. Your perception values the unusual, the crafted, and the intentional over the naturally pleasant or conventionally pretty."
  }
};

export default function Home() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showAnalysis, setShowAnalysis] = useState(false);

  const handleAnswer = (type: string) => {
    setSelectedAnswer(type);
    setShowAnalysis(true);
  };

  const handleNext = () => {
    if (selectedAnswer) {
      const newAnswers = [...answers, selectedAnswer];
      setAnswers(newAnswers);
      setSelectedAnswer(null);
      setShowAnalysis(false);

      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        setShowResults(true);
      }
    }
  };

  const calculateResult = () => {
    const counts: Record<string, number> = {
      emotional: 0,
      natural: 0,
      mathematical: 0,
      aesthetic: 0
    };

    answers.forEach(answer => {
      counts[answer]++;
    });

    return Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResults(false);
    setSelectedAnswer(null);
    setShowAnalysis(false);
  };

  if (showResults) {
    const resultType = calculateResult();
    const result = personalityTypes[resultType];

    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full p-8 md:p-12">
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">{result.icon}</div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              {result.title}
            </h1>
            <div className="text-gray-400 text-sm mb-6">⸻ 🌟 ⸻</div>
            <p className="text-lg text-gray-700 leading-relaxed">
              {result.description}
            </p>
          </div>

          <div className="space-y-6 mb-8">
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Your Traits:</h2>
              <ul className="space-y-3">
                {result.traits.map((trait, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-purple-500 mr-2">▸</span>
                    <span className="text-gray-700">{trait}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-6 rounded-lg">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">
                How You Perceive Beauty:
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {result.perception}
              </p>
            </div>
          </div>

          <button
            onClick={resetQuiz}
            className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-4 rounded-lg font-semibold hover:from-purple-700 hover:to-indigo-700 transition-all shadow-lg"
          >
            Take Quiz Again
          </button>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];
  const currentAnswer = selectedAnswer
    ? question.options.find(opt => opt.type === selectedAnswer)
    : null;

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full p-6 md:p-10">
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm font-semibold text-purple-600">
              Question {currentQuestion + 1} of {questions.length}
            </span>
            <span className="text-sm text-gray-500">
              {Math.round(((currentQuestion) / questions.length) * 100)}% Complete
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-purple-600 to-indigo-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestion) / questions.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="text-center mb-2">
          <div className="text-gray-400 text-sm mb-4">🌟 ⸻ 🌟</div>
        </div>

        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 text-center leading-relaxed">
          {question.question}
        </h2>

        <div className="space-y-4 mb-8">
          {question.options.map((option) => (
            <button
              key={option.label}
              onClick={() => handleAnswer(option.type)}
              disabled={showAnalysis}
              className={`w-full text-left p-5 rounded-xl border-2 transition-all ${
                selectedAnswer === option.type
                  ? 'border-purple-600 bg-purple-50'
                  : 'border-gray-200 hover:border-purple-300 hover:bg-gray-50'
              } ${showAnalysis ? 'cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <div className="flex items-start">
                <span className="font-bold text-purple-600 mr-3 text-lg">
                  {option.label}
                </span>
                <span className="text-gray-800 flex-1">
                  {option.text}
                </span>
              </div>
            </button>
          ))}
        </div>

        {showAnalysis && currentAnswer && (
          <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-6 rounded-xl mb-6 animate-fadeIn">
            <h3 className="font-semibold text-gray-800 mb-2">
              🔍 Psychological Analysis:
            </h3>
            <p className="text-gray-700 leading-relaxed">
              {currentAnswer.analysis}
            </p>
          </div>
        )}

        {showAnalysis && (
          <button
            onClick={handleNext}
            className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-4 rounded-lg font-semibold hover:from-purple-700 hover:to-indigo-700 transition-all shadow-lg"
          >
            {currentQuestion < questions.length - 1 ? 'Next Question' : 'See Results'}
          </button>
        )}

        {!showAnalysis && (
          <p className="text-center text-gray-500 text-sm">
            Select an answer to continue
          </p>
        )}
      </div>
    </div>
  );
}
