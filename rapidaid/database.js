<<<<<<< HEAD
// ============================================================
// RapidAid - First Aid Database
// Comprehensive database of symptoms, follow-up questions,
// and step-by-step first aid instructions
// ============================================================

const firstAidDatabase = {

  // ──────────────────────────────────────────────
  // 1. BLEEDING
  // ──────────────────────────────────────────────
  bleeding: {
    id: "bleeding",
    title: "Bleeding",
    icon: "🩸",
    category: "injury",
    keywords: ["bleeding", "blood", "cut", "wound", "laceration", "gash", "hemorrhage", "blood loss"],
    followUpQuestions: [
      {
        id: "severity",
        question: "How severe is the bleeding?",
        options: ["Minor (small cut/scrape)", "Moderate (steady flow)", "Severe (heavy/spurting blood)"]
      },
      {
        id: "location",
        question: "Where is the bleeding from?",
        options: ["Head/Face", "Arm/Hand", "Leg/Foot", "Chest/Abdomen", "Nose", "Mouth"]
      },
      {
        id: "cause",
        question: "What caused the bleeding?",
        options: ["Cut by sharp object", "Fall/Impact", "Animal bite", "Puncture wound", "Unknown/Other"]
      }
    ],
    treatments: {
      default: {
        title: "General Bleeding First Aid",
        warning: "If bleeding is severe or won't stop after 10 minutes of pressure, call emergency services immediately!",
        steps: [
          { text: "Ensure your safety first. Wear gloves if available to prevent infection.", detail: "If no gloves, use a clean plastic bag or multiple layers of cloth." },
          { text: "Apply direct pressure to the wound using a clean cloth or bandage.", detail: "Press firmly and steadily. Do not lift the cloth to check — this disrupts clot formation." },
          { text: "If blood soaks through, add more layers on top — do NOT remove the first cloth.", detail: "Removing it will disrupt any clotting that has started." },
          { text: "Elevate the injured area above heart level if possible.", detail: "This helps reduce blood flow to the wound." },
          { text: "Maintain pressure for at least 10–15 minutes without interruption.", detail: "Use a bandage to hold the cloth in place if needed." },
          { text: "Once bleeding slows, secure the dressing with a bandage or tape.", detail: "Do not wrap too tightly — check for circulation in fingers/toes." },
          { text: "Keep the person calm, warm, and lying down if possible.", detail: "This helps prevent shock." },
          { text: "Monitor the person until medical help arrives.", detail: "Watch for signs of shock: pale skin, rapid breathing, confusion." }
        ]
      },
      severe: {
        title: "Severe Bleeding Emergency",
        warning: "CALL EMERGENCY SERVICES IMMEDIATELY! Severe blood loss can be life-threatening within minutes.",
        steps: [
          { text: "Call emergency services (ambulance) right away or have someone else call.", detail: "Every second counts with severe bleeding." },
          { text: "Apply firm, direct pressure with a clean cloth, towel, or clothing.", detail: "Use both hands if needed. Push hard and don't let go." },
          { text: "If bleeding is from a limb and won't stop, apply a tourniquet 2–3 inches above the wound.", detail: "Use a belt, tie, or torn cloth. Twist tight until bleeding stops. Note the time applied." },
          { text: "DO NOT remove any objects embedded in the wound.", detail: "Apply pressure around the object, not directly on it." },
          { text: "Lay the person down and elevate their legs (unless leg is injured).", detail: "This helps maintain blood flow to vital organs." },
          { text: "Keep the person warm with a blanket or coat.", detail: "Blood loss causes body temperature to drop." },
          { text: "Do NOT give the person anything to eat or drink.", detail: "They may need surgery, and food/liquid can cause complications." },
          { text: "Keep talking to the person and keep them conscious if possible.", detail: "Monitor breathing and pulse until help arrives." }
        ]
      },
      nosebleed: {
        title: "Nosebleed First Aid",
        warning: "If nosebleed lasts more than 20 minutes or follows a head injury, seek medical help.",
        steps: [
          { text: "Have the person sit upright and lean slightly forward.", detail: "Leaning forward prevents blood from going down the throat." },
          { text: "Pinch the soft part of the nose firmly with thumb and index finger.", detail: "Pinch just below the bony bridge, not at the tip." },
          { text: "Hold the pinch continuously for 10–15 minutes.", detail: "Do NOT release to check if bleeding has stopped." },
          { text: "Breathe through the mouth while pinching the nose.", detail: "Stay calm and breathe slowly." },
          { text: "Apply a cold compress or ice pack to the bridge of the nose.", detail: "Wrap ice in a cloth — don't apply directly to skin." },
          { text: "After bleeding stops, avoid blowing nose for several hours.", detail: "Blowing can dislodge the clot and restart bleeding." },
          { text: "If bleeding restarts, repeat the pinching for another 15 minutes.", detail: "Seek medical help if it doesn't stop after the second attempt." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 2. BURNS
  // ──────────────────────────────────────────────
  burns: {
    id: "burns",
    title: "Burns",
    icon: "🔥",
    category: "injury",
    keywords: ["burn", "burns", "scalding", "scald", "fire", "hot", "thermal", "steam burn", "sunburn"],
    followUpQuestions: [
      {
        id: "type",
        question: "What type of burn is it?",
        options: ["Heat/Fire burn", "Hot liquid/Steam (scald)", "Chemical burn", "Electrical burn", "Sunburn"]
      },
      {
        id: "severity",
        question: "How does the burn look?",
        options: ["Red skin, no blisters (1st degree)", "Blisters present, very painful (2nd degree)", "White/charred skin, may be numb (3rd degree)"]
      },
      {
        id: "size",
        question: "How large is the burn area?",
        options: ["Smaller than palm of hand", "Larger than palm but less than arm", "Large area (whole limb or more)"]
      }
    ],
    treatments: {
      default: {
        title: "General Burn First Aid",
        warning: "For chemical, electrical, or large/deep burns, call emergency services immediately!",
        steps: [
          { text: "Remove the person from the source of the burn safely.", detail: "Ensure the area is safe before approaching." },
          { text: "Cool the burn under cool (not cold/ice) running water for at least 20 minutes.", detail: "Start within the first 3 hours if possible. This is the single most effective first aid for burns." },
          { text: "Remove any clothing or jewelry near the burn ONLY if it's not stuck to the skin.", detail: "Cut around stuck clothing. Do NOT pull anything off the burn." },
          { text: "Do NOT apply ice, butter, toothpaste, or any home remedies.", detail: "These can worsen the burn and increase risk of infection." },
          { text: "After cooling, cover the burn loosely with a clean, non-fluffy material.", detail: "Use cling film (plastic wrap) or a clean plastic bag as a sterile cover." },
          { text: "Do NOT pop any blisters — they protect against infection.", detail: "If blisters break on their own, keep the area clean." },
          { text: "Give over-the-counter pain relief if available (ibuprofen or paracetamol).", detail: "Follow dosage instructions on the packaging." },
          { text: "Keep the person warm (cover unburned areas) and give small sips of water.", detail: "Burns cause fluid loss. Watch for signs of shock." },
          { text: "Seek medical attention for burns larger than the palm, on the face, hands, feet, or genitals.", detail: "Also seek help for any burn in a child or elderly person." }
        ]
      },
      chemical: {
        title: "Chemical Burn First Aid",
        warning: "CALL EMERGENCY SERVICES! Chemical burns can continue to damage tissue.",
        steps: [
          { text: "Call emergency services immediately.", detail: "Try to identify the chemical involved." },
          { text: "Protect yourself — wear gloves and avoid touching the chemical.", detail: "Don't become a second victim." },
          { text: "Remove contaminated clothing carefully.", detail: "Cut clothes off if necessary. Avoid spreading the chemical." },
          { text: "Flush the area with large amounts of clean running water for at least 20 minutes.", detail: "Use a gentle stream, not high pressure. Direct water away from unaffected skin." },
          { text: "Do NOT try to neutralize the chemical.", detail: "Adding another chemical can cause a dangerous reaction." },
          { text: "Cover the area loosely with a clean, dry dressing.", detail: "Do not use cotton wool — fibers can stick to the burn." },
          { text: "If the chemical is in the eyes, flush eyes with clean water for at least 20 minutes.", detail: "Hold eyelids open and let water run from inner corner outward." },
          { text: "Monitor for shock and keep the person comfortable until help arrives.", detail: "Keep them warm and reassured." }
        ]
      },
      electrical: {
        title: "Electrical Burn First Aid",
        warning: "DANGER! Do NOT touch the person if they're still in contact with the electrical source!",
        steps: [
          { text: "Do NOT touch the person until the power source is turned off.", detail: "Switch off the power at the mains if possible." },
          { text: "If you cannot turn off the power, use a non-conducting object to separate the person from the source.", detail: "Use dry wood, rubber, or plastic. NEVER use anything wet or metal." },
          { text: "Call emergency services immediately.", detail: "Electrical burns are often deeper than they appear on the surface." },
          { text: "Check for breathing and pulse. Begin CPR if needed.", detail: "Electrical shock can stop the heart." },
          { text: "Look for TWO burn marks — entry and exit points of the electricity.", detail: "Treat both burn sites." },
          { text: "Cool any visible burns with cool running water for 20 minutes.", detail: "Cover loosely with a clean dressing." },
          { text: "Do not move the person unnecessarily — they may have other injuries from falling.", detail: "Keep them still and comfortable until paramedics arrive." },
          { text: "Monitor continuously for changes in consciousness or breathing.", detail: "Be prepared to perform CPR at any time." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 3. CHOKING
  // ──────────────────────────────────────────────
  choking: {
    id: "choking",
    title: "Choking",
    icon: "😰",
    category: "emergency",
    keywords: ["choking", "choke", "can't breathe", "blocked airway", "food stuck", "swallowed", "airway obstruction", "gagging"],
    followUpQuestions: [
      {
        id: "age",
        question: "How old is the person choking?",
        options: ["Adult (12+ years)", "Child (1–12 years)", "Infant (under 1 year)"]
      },
      {
        id: "severity",
        question: "Can the person cough or speak?",
        options: ["Yes, coughing/speaking (mild)", "No, cannot cough or speak (severe)", "Person is unconscious"]
      }
    ],
    treatments: {
      default: {
        title: "Choking First Aid — Adult",
        warning: "If the person cannot cough, speak, or breathe, act immediately! Call emergency services!",
        steps: [
          { text: "Ask 'Are you choking?' — if they can cough forcefully, encourage them to keep coughing.", detail: "A strong cough is the body's best way to clear a blockage." },
          { text: "If they cannot cough, speak, or breathe, call emergency services.", detail: "Have someone else call while you help." },
          { text: "Stand behind the person and slightly to one side.", detail: "Support their chest with one hand and lean them forward." },
          { text: "Give up to 5 sharp back blows between the shoulder blades.", detail: "Use the heel of your hand. Check after each blow if the blockage is cleared." },
          { text: "If back blows don't work, perform abdominal thrusts (Heimlich maneuver).", detail: "Stand behind the person, place your fist above their navel, grab with other hand, and thrust inward and upward." },
          { text: "Repeat: 5 back blows, then 5 abdominal thrusts.", detail: "Continue alternating until the object is expelled or the person becomes unconscious." },
          { text: "If the person becomes unconscious, lower them to the ground carefully.", detail: "Begin CPR immediately — chest compressions can help dislodge the object." },
          { text: "After the object is cleared, seek medical evaluation.", detail: "Abdominal thrusts can cause internal injury. Also check for remaining pieces." }
        ]
      },
      infant: {
        title: "Choking First Aid — Infant (Under 1 Year)",
        warning: "DO NOT use abdominal thrusts on an infant! Use back blows and chest thrusts instead.",
        steps: [
          { text: "Lay the infant face-down along your forearm, supporting their head.", detail: "Keep the head lower than the body. Rest your arm on your thigh." },
          { text: "Give up to 5 firm back blows between the shoulder blades.", detail: "Use the heel of one hand. Check the mouth after each blow." },
          { text: "If back blows don't work, turn the infant face-up on your forearm.", detail: "Support the head and keep it lower than the body." },
          { text: "Give up to 5 chest thrusts using 2 fingers on the center of the chest.", detail: "Press down about 1.5 inches (4 cm). Check the mouth between thrusts." },
          { text: "Alternate 5 back blows and 5 chest thrusts until the object is removed.", detail: "If the infant becomes unconscious, begin infant CPR immediately." },
          { text: "Call emergency services if not already done.", detail: "Even if the object is removed, the infant should be checked by a doctor." },
          { text: "Do NOT do a blind finger sweep in an infant's mouth.", detail: "Only remove objects you can clearly see, to avoid pushing them deeper." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 4. FRACTURES / BROKEN BONES
  // ──────────────────────────────────────────────
  fractures: {
    id: "fractures",
    title: "Fractures / Broken Bones",
    icon: "🦴",
    category: "injury",
    keywords: ["fracture", "broken bone", "break", "bone", "cracked", "snapped", "dislocation", "sprain", "swelling"],
    followUpQuestions: [
      {
        id: "location",
        question: "Where is the suspected fracture?",
        options: ["Arm/Wrist/Hand", "Leg/Ankle/Foot", "Rib/Chest", "Hip/Pelvis", "Spine/Back/Neck", "Collarbone/Shoulder"]
      },
      {
        id: "type",
        question: "What can you see?",
        options: ["Swelling and pain but skin intact (closed)", "Bone visible through skin (open/compound)", "Limb looks deformed/bent wrong way"]
      },
      {
        id: "cause",
        question: "What caused the injury?",
        options: ["Fall", "Vehicle accident", "Sports injury", "Direct blow/impact", "Twist/sudden movement"]
      }
    ],
    treatments: {
      default: {
        title: "Fracture First Aid",
        warning: "Do NOT try to straighten or push a bone back in. For suspected spine/neck injuries, do NOT move the person!",
        steps: [
          { text: "Call emergency services, especially for open fractures or spine/hip injuries.", detail: "Keep the person still and calm while waiting." },
          { text: "Do NOT move the injured area. Immobilize it in the position found.", detail: "Any movement can worsen the break and cause more pain." },
          { text: "If there is an open wound with bone visible, cover it with a clean dressing.", detail: "Do NOT push the bone back in. Apply gentle pressure around (not on) the wound if bleeding." },
          { text: "Immobilize the fracture using a splint if you have materials.", detail: "Use rigid items (boards, rolled newspaper, sturdy sticks) padded with cloth. Splint should extend beyond joints above and below the break." },
          { text: "Apply ice wrapped in cloth to reduce swelling (20 minutes on, 20 minutes off).", detail: "Never apply ice directly to skin." },
          { text: "Elevate the injured area if possible without causing more pain.", detail: "Use pillows or folded blankets for support." },
          { text: "Monitor for signs of shock: pale skin, rapid breathing, dizziness.", detail: "Keep the person warm and lying down." },
          { text: "Do NOT give food or drink — surgery may be needed.", detail: "Offer reassurance and keep them comfortable until help arrives." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 5. HEART ATTACK
  // ──────────────────────────────────────────────
  heartAttack: {
    id: "heartAttack",
    title: "Heart Attack",
    icon: "❤️‍🩹",
    category: "emergency",
    keywords: ["heart attack", "chest pain", "heart", "cardiac", "heart failure", "angina", "crushing chest", "arm pain"],
    followUpQuestions: [
      {
        id: "symptoms",
        question: "What symptoms are present?",
        options: ["Chest pain/pressure", "Pain spreading to arm/jaw/back", "Shortness of breath", "Nausea/sweating", "Dizziness/fainting"]
      },
      {
        id: "consciousness",
        question: "Is the person conscious?",
        options: ["Yes, conscious and alert", "Yes, but confused/drowsy", "No, unconscious"]
      }
    ],
    treatments: {
      default: {
        title: "Heart Attack First Aid",
        warning: "CALL EMERGENCY SERVICES IMMEDIATELY! Every minute counts during a heart attack.",
        steps: [
          { text: "Call emergency services (ambulance) IMMEDIATELY.", detail: "Tell them you suspect a heart attack. Don't delay!" },
          { text: "Have the person sit down in a comfortable position — often semi-upright is best.", detail: "A 'W' position (knees bent, back supported) is ideal. This eases the workload on the heart." },
          { text: "If available, give them one regular aspirin (300mg) to chew slowly.", detail: "Aspirin helps thin the blood. Do NOT give if allergic to aspirin." },
          { text: "Loosen any tight clothing around their neck and chest.", detail: "Remove ties, unbutton shirts, loosen belts." },
          { text: "Keep the person calm and reassured. Do not let them exert themselves.", detail: "Anxiety increases heart workload. Speak calmly and stay with them." },
          { text: "If they have prescribed nitroglycerin, help them take it as directed.", detail: "Do NOT give someone else's medication." },
          { text: "If the person becomes unconscious and stops breathing, begin CPR immediately.", detail: "Push hard and fast in the center of the chest — 100–120 compressions per minute." },
          { text: "If an AED (defibrillator) is available, use it as soon as possible.", detail: "Follow the device's voice instructions. It will tell you when to deliver a shock." },
          { text: "Continue CPR/AED until emergency services arrive.", detail: "Do not stop compressions unless the person starts breathing normally." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 6. STROKE
  // ──────────────────────────────────────────────
  stroke: {
    id: "stroke",
    title: "Stroke",
    icon: "🧠",
    category: "emergency",
    keywords: ["stroke", "face drooping", "speech difficulty", "arm weakness", "paralysis", "brain", "slurred speech"],
    followUpQuestions: [
      {
        id: "fast",
        question: "Use FAST test — which signs are present?",
        options: ["Face drooping on one side", "Arm weakness (can't raise both arms)", "Speech is slurred or strange", "Multiple signs present"]
      },
      {
        id: "time",
        question: "When did symptoms start?",
        options: ["Less than 1 hour ago", "1–3 hours ago", "More than 3 hours ago", "Unknown"]
      }
    ],
    treatments: {
      default: {
        title: "Stroke First Aid (Remember FAST)",
        warning: "CALL EMERGENCY SERVICES IMMEDIATELY! Treatment within the first hour dramatically improves outcomes.",
        steps: [
          { text: "Call emergency services IMMEDIATELY and tell them you suspect a stroke.", detail: "Note the time when symptoms first appeared — this is crucial for treatment decisions." },
          { text: "Use the FAST test: Face (smile—does one side droop?), Arms (raise both—does one drift?), Speech (repeat a phrase—is it slurred?), Time (call for help).", detail: "This helps confirm stroke and communicates clearly to paramedics." },
          { text: "Help the person lie down with their head and shoulders slightly raised.", detail: "Tilt their head to the side slightly in case of vomiting." },
          { text: "Do NOT give them anything to eat or drink.", detail: "Stroke can affect swallowing, creating a choking risk." },
          { text: "Loosen any tight clothing.", detail: "Remove glasses, loosen collars and belts." },
          { text: "If the person is conscious, keep them calm and reassured.", detail: "They may be confused or frightened. Speak clearly and simply." },
          { text: "If they become unconscious but are breathing, place them in the recovery position.", detail: "Lie them on their side with their top leg bent for stability." },
          { text: "If they stop breathing, begin CPR immediately.", detail: "Continue until emergency services arrive." },
          { text: "Do NOT give any medication (including aspirin).", detail: "Some strokes are caused by bleeding, and blood thinners can make them worse." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 7. ALLERGIC REACTION / ANAPHYLAXIS
  // ──────────────────────────────────────────────
  allergicReaction: {
    id: "allergicReaction",
    title: "Allergic Reaction / Anaphylaxis",
    icon: "⚠️",
    category: "emergency",
    keywords: ["allergy", "allergic", "anaphylaxis", "swelling", "hives", "rash", "difficulty breathing", "epipen", "bee sting", "food allergy", "nut allergy"],
    followUpQuestions: [
      {
        id: "severity",
        question: "How severe is the reaction?",
        options: ["Mild (rash, itching, minor swelling)", "Moderate (widespread hives, facial swelling)", "Severe (difficulty breathing, throat swelling, dizziness)"]
      },
      {
        id: "cause",
        question: "What caused the reaction (if known)?",
        options: ["Food (nuts, shellfish, etc.)", "Insect sting/bite", "Medication", "Latex/chemical", "Unknown"]
      },
      {
        id: "epipen",
        question: "Does the person have an epinephrine auto-injector (EpiPen)?",
        options: ["Yes", "No", "Don't know"]
      }
    ],
    treatments: {
      default: {
        title: "Allergic Reaction / Anaphylaxis First Aid",
        warning: "Anaphylaxis is life-threatening! If there is any difficulty breathing or throat swelling, use an EpiPen and call emergency services IMMEDIATELY!",
        steps: [
          { text: "For severe reactions: Call emergency services IMMEDIATELY.", detail: "Tell them it's anaphylaxis. Time is critical." },
          { text: "If the person has an EpiPen, help them use it immediately.", detail: "Inject into outer thigh (through clothing if needed). Hold for 10 seconds." },
          { text: "Remove the trigger if possible (stinger, food from mouth).", detail: "For bee stings, scrape the stinger out with a flat edge — don't squeeze it." },
          { text: "Help the person lie down with legs elevated.", detail: "If they're having trouble breathing, let them sit upright instead." },
          { text: "If breathing difficulty worsens after EpiPen, a second dose can be given after 5–15 minutes.", detail: "Only if a second auto-injector is available." },
          { text: "For mild reactions: Give antihistamine if available (e.g., diphenhydramine/Benadryl).", detail: "Follow dosage instructions. This helps with itching and mild swelling." },
          { text: "Apply a cool compress to itchy or swollen areas.", detail: "This can help reduce discomfort." },
          { text: "Monitor continuously — mild reactions can escalate quickly.", detail: "Watch for worsening breathing, spreading rash, or dropping consciousness." },
          { text: "Stay with the person until emergency help arrives.", detail: "Be prepared to perform CPR if they stop breathing." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 8. POISONING
  // ──────────────────────────────────────────────
  poisoning: {
    id: "poisoning",
    title: "Poisoning",
    icon: "☠️",
    category: "emergency",
    keywords: ["poison", "poisoning", "ingested", "swallowed", "toxic", "overdose", "chemical", "medication overdose", "food poisoning", "vomiting"],
    followUpQuestions: [
      {
        id: "type",
        question: "What type of poisoning is suspected?",
        options: ["Swallowed substance (food, chemical, medication)", "Inhaled (gas, fumes, smoke)", "Skin contact (chemical on skin)", "Injected/stung"]
      },
      {
        id: "substance",
        question: "Do you know what substance was involved?",
        options: ["Household cleaner/chemical", "Medication/drugs", "Food (food poisoning)", "Plant/mushroom", "Unknown"]
      },
      {
        id: "consciousness",
        question: "Is the person conscious?",
        options: ["Yes, conscious and alert", "Yes, but drowsy/confused", "No, unconscious"]
      }
    ],
    treatments: {
      default: {
        title: "Poisoning First Aid",
        warning: "CALL POISON CONTROL or EMERGENCY SERVICES immediately! Do NOT induce vomiting unless specifically told to by a medical professional.",
        steps: [
          { text: "Call Poison Control or emergency services immediately.", detail: "Try to identify the poison — keep the container, plant, or substance for identification." },
          { text: "Do NOT make the person vomit unless told to by medical professionals.", detail: "Some substances cause more damage coming back up (acids, petroleum products)." },
          { text: "If the poison was swallowed and the person is conscious and alert, you may give small sips of water.", detail: "Do NOT give water if the person is drowsy, unconscious, or having seizures." },
          { text: "If poison is on the skin, remove contaminated clothing and rinse skin with water for 20 minutes.", detail: "Wear gloves to protect yourself." },
          { text: "If poison was inhaled, move the person to fresh air immediately.", detail: "Open windows and doors. Do not enter a gas-filled room without protection." },
          { text: "If the person is unconscious but breathing, place them in the recovery position.", detail: "Turn them on their side with top leg bent. This prevents choking on vomit." },
          { text: "If the person stops breathing, begin CPR.", detail: "If poisoning is from a chemical, use a barrier or bag-valve mask to protect yourself." },
          { text: "Do NOT give activated charcoal unless directed by medical professionals.", detail: "It's not effective for all poisons and can be harmful." },
          { text: "Note the time of poisoning and amount ingested if possible.", detail: "This information is critical for medical treatment." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 9. DROWNING
  // ──────────────────────────────────────────────
  drowning: {
    id: "drowning",
    title: "Drowning",
    icon: "🌊",
    category: "emergency",
    keywords: ["drowning", "water", "submersion", "swimming", "pool", "near drowning", "underwater", "can't swim"],
    followUpQuestions: [
      {
        id: "status",
        question: "What is the person's current status?",
        options: ["Out of water and breathing", "Out of water but not breathing", "Still in water", "Breathing but coughing/choking"]
      }
    ],
    treatments: {
      default: {
        title: "Drowning First Aid",
        warning: "CALL EMERGENCY SERVICES! Do NOT enter the water unless you are trained. Use a rope, flotation device, or pole to reach them.",
        steps: [
          { text: "Call emergency services immediately.", detail: "Shout for help. Call for a lifeguard if at a pool or beach." },
          { text: "If the person is in water, try to reach them WITHOUT entering the water yourself.", detail: "Throw a rope, life ring, or flotation device. Extend a pole or towel." },
          { text: "Only enter water as a last resort and only if you are a confident swimmer.", detail: "Approach from behind to prevent the person from pushing you under. Use a flotation device." },
          { text: "Once out of water, check if the person is breathing.", detail: "Look for chest movement, listen for breath, feel for air on your cheek." },
          { text: "If not breathing, begin CPR immediately — start with 5 rescue breaths.", detail: "For drowning, rescue breaths are especially important as the issue is lack of oxygen." },
          { text: "Continue CPR: 30 chest compressions then 2 rescue breaths.", detail: "Push hard and fast in the center of the chest. Continue until they breathe or help arrives." },
          { text: "If the person is breathing, place them in the recovery position.", detail: "This allows water to drain from the mouth and prevents choking." },
          { text: "Remove wet clothing and keep the person warm.", detail: "Cover with blankets or dry clothing. Hypothermia is a risk." },
          { text: "Even if the person seems fine, they MUST see a doctor.", detail: "'Secondary drowning' can cause problems hours later from water in the lungs." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 10. SEIZURES / EPILEPSY
  // ──────────────────────────────────────────────
  seizures: {
    id: "seizures",
    title: "Seizures / Epilepsy",
    icon: "⚡",
    category: "emergency",
    keywords: ["seizure", "epilepsy", "convulsion", "fit", "shaking", "unconscious shaking", "tremors", "jerking"],
    followUpQuestions: [
      {
        id: "history",
        question: "Does the person have a known seizure condition?",
        options: ["Yes, known epilepsy", "No / First-time seizure", "Don't know"]
      },
      {
        id: "duration",
        question: "How long has the seizure lasted?",
        options: ["Less than 2 minutes", "2–5 minutes", "More than 5 minutes", "It has stopped"]
      }
    ],
    treatments: {
      default: {
        title: "Seizure First Aid",
        warning: "Call emergency services if: the seizure lasts more than 5 minutes, it's a first seizure, or the person is injured/in water.",
        steps: [
          { text: "Stay calm and note the time the seizure started.", detail: "Timing is important — a seizure over 5 minutes is a medical emergency." },
          { text: "Clear the area of dangerous objects that could cause injury.", detail: "Move furniture, sharp objects, and hard items away from the person." },
          { text: "Do NOT restrain the person or try to hold them down.", detail: "Let the seizure run its course. Restraining can cause injuries." },
          { text: "Do NOT put anything in their mouth.", detail: "People cannot swallow their tongue. Objects in the mouth can break teeth or cause choking." },
          { text: "Place something soft under their head if possible.", detail: "A folded jacket or towel protects the head from the ground." },
          { text: "Once the seizure stops, gently roll them onto their side (recovery position).", detail: "This keeps the airway clear and allows saliva/fluids to drain." },
          { text: "Stay with the person until they are fully conscious and aware.", detail: "They may be confused or drowsy. Speak calmly and reassure them." },
          { text: "Do NOT give food, water, or medication until they are fully alert.", detail: "There is a choking risk while the person is still recovering." },
          { text: "Call emergency services if: seizure lasts 5+ minutes, another seizure follows quickly, or the person doesn't regain consciousness.", detail: "Also call if this is their first seizure or if they are injured." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 11. SNAKE BITE
  // ──────────────────────────────────────────────
  snakeBite: {
    id: "snakeBite",
    title: "Snake Bite",
    icon: "🐍",
    category: "injury",
    keywords: ["snake", "snake bite", "bite", "venom", "venomous", "cobra", "viper", "reptile bite"],
    followUpQuestions: [
      {
        id: "type",
        question: "Do you know if the snake was venomous?",
        options: ["Yes, venomous (or suspected)", "Non-venomous", "Don't know / Didn't see the snake"]
      },
      {
        id: "symptoms",
        question: "What symptoms are present?",
        options: ["Pain and swelling at bite", "Numbness or tingling", "Difficulty breathing", "Nausea/vomiting", "No symptoms yet"]
      }
    ],
    treatments: {
      default: {
        title: "Snake Bite First Aid",
        warning: "SEEK MEDICAL HELP IMMEDIATELY for any snake bite! Treat all bites as potentially venomous.",
        steps: [
          { text: "Move away from the snake — do NOT try to catch or kill it.", detail: "Take a photo from a safe distance if possible for identification." },
          { text: "Call emergency services immediately.", detail: "Anti-venom treatment may be needed, and it's time-sensitive." },
          { text: "Keep the person calm and still. Minimize movement.", detail: "Movement increases venom spread through the body." },
          { text: "Remove jewelry and tight clothing near the bite area.", detail: "Swelling will occur, and these items can cut off circulation." },
          { text: "Immobilize the bitten limb and keep it at or below heart level.", detail: "Use a splint or sling if available." },
          { text: "Do NOT cut the wound, suck out venom, or apply a tourniquet.", detail: "These old methods are harmful and don't help." },
          { text: "Do NOT apply ice or cold packs to the bite.", detail: "Cold can worsen tissue damage." },
          { text: "Do NOT give the person alcohol or medication.", detail: "Alcohol speeds up venom absorption." },
          { text: "Cover the bite loosely with a clean, dry bandage.", detail: "Mark the edge of swelling with a pen and note the time to track progression." },
          { text: "Monitor breathing and be prepared to perform CPR.", detail: "Some venoms can cause respiratory failure." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 12. HEAT STROKE / HEAT EXHAUSTION
  // ──────────────────────────────────────────────
  heatStroke: {
    id: "heatStroke",
    title: "Heat Stroke / Heat Exhaustion",
    icon: "🌡️",
    category: "emergency",
    keywords: ["heat stroke", "heatstroke", "heat exhaustion", "overheating", "sun stroke", "dehydration", "hot", "fainting in heat"],
    followUpQuestions: [
      {
        id: "severity",
        question: "What symptoms are present?",
        options: ["Heavy sweating, weakness, nausea (heat exhaustion)", "Hot dry skin, confusion, no sweating (heat stroke)", "Fainting or loss of consciousness"]
      }
    ],
    treatments: {
      default: {
        title: "Heat Stroke / Heat Exhaustion First Aid",
        warning: "Heat stroke is a LIFE-THREATENING emergency! If the person has hot, dry skin and confusion, call emergency services NOW!",
        steps: [
          { text: "Move the person to a cool, shaded area or air-conditioned space.", detail: "Get out of direct sunlight immediately." },
          { text: "Call emergency services if you suspect heat stroke (hot skin, no sweating, confusion).", detail: "Heat stroke can cause organ damage and death." },
          { text: "Remove excess clothing to help cool the body.", detail: "Loosen or remove unnecessary layers." },
          { text: "Cool the person rapidly with any means available.", detail: "Fan them, apply cool wet cloths to skin, or spray with cool water." },
          { text: "Apply ice packs to the neck, armpits, and groin area.", detail: "These areas have blood vessels close to the surface for fast cooling." },
          { text: "If conscious and able to swallow, give cool water in small sips.", detail: "Add a pinch of salt if available, or use a sports drink." },
          { text: "Do NOT give ice-cold water to drink — it can cause stomach cramps.", detail: "Cool or room temperature water is better." },
          { text: "If the person vomits, turn them on their side to prevent choking.", detail: "Continue cooling efforts." },
          { text: "Continue cooling and monitoring until emergency help arrives or temperature drops below 38°C (100.4°F).", detail: "Check temperature every few minutes if a thermometer is available." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 13. HYPOTHERMIA / COLD EXPOSURE
  // ──────────────────────────────────────────────
  hypothermia: {
    id: "hypothermia",
    title: "Hypothermia / Cold Exposure",
    icon: "🥶",
    category: "emergency",
    keywords: ["hypothermia", "cold", "freezing", "frostbite", "shivering", "cold exposure", "frozen"],
    followUpQuestions: [
      {
        id: "severity",
        question: "What symptoms are present?",
        options: ["Shivering, cold skin, alert (mild)", "Confusion, drowsiness, slurred speech (moderate)", "No shivering, very cold, barely conscious (severe)"]
      },
      {
        id: "frostbite",
        question: "Are there signs of frostbite (white/gray patches, numbness)?",
        options: ["Yes", "No", "Not sure"]
      }
    ],
    treatments: {
      default: {
        title: "Hypothermia First Aid",
        warning: "Severe hypothermia is life-threatening! Call emergency services for moderate or severe cases.",
        steps: [
          { text: "Move the person to a warm, dry, sheltered area.", detail: "Protect from wind and further heat loss." },
          { text: "Call emergency services for moderate or severe cases.", detail: "Signs: confusion, drowsiness, loss of shivering." },
          { text: "Remove any wet clothing gently and replace with dry layers.", detail: "Handle the person gently — rough movement can cause cardiac arrest in severe hypothermia." },
          { text: "Warm the person gradually — focus on the body core (chest, neck, head, groin).", detail: "Use warm (not hot) blankets, skin-to-skin contact, or warm water bottles." },
          { text: "If conscious and able to swallow, give warm (not hot) sweet drinks.", detail: "Avoid caffeine and alcohol — they worsen heat loss." },
          { text: "Do NOT use direct heat (hot water, heating pads, fire).", detail: "Rapid warming can cause dangerous heart rhythms." },
          { text: "Do NOT rub frostbitten areas or apply snow/ice to them.", detail: "This causes further tissue damage." },
          { text: "If the person is unconscious, check breathing and begin CPR if needed.", detail: "People with hypothermia can sometimes be revived even after long periods." },
          { text: "Keep monitoring and warming until medical help arrives.", detail: "Recovery from hypothermia takes time. Don't give up." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 14. HEAD INJURY / CONCUSSION
  // ──────────────────────────────────────────────
  headInjury: {
    id: "headInjury",
    title: "Head Injury / Concussion",
    icon: "🤕",
    category: "injury",
    keywords: ["head injury", "concussion", "head trauma", "bump on head", "skull", "brain injury", "knocked out", "hit head"],
    followUpQuestions: [
      {
        id: "consciousness",
        question: "Is the person conscious?",
        options: ["Yes, fully conscious", "Was unconscious but now awake", "Currently unconscious"]
      },
      {
        id: "symptoms",
        question: "What symptoms are present?",
        options: ["Headache only", "Dizziness/confusion", "Vomiting", "Clear fluid from nose/ears", "Seizures"]
      }
    ],
    treatments: {
      default: {
        title: "Head Injury / Concussion First Aid",
        warning: "Call emergency services for: loss of consciousness, repeated vomiting, seizures, clear fluid from ears/nose, or worsening confusion.",
        steps: [
          { text: "Keep the person still. Do NOT move them if you suspect a neck/spine injury.", detail: "A head injury can also involve the neck and spine." },
          { text: "Call emergency services if there was loss of consciousness or if symptoms are severe.", detail: "Better to be cautious with head injuries." },
          { text: "If conscious, help them sit in a comfortable position with head and shoulders slightly raised.", detail: "This can help reduce pressure in the head." },
          { text: "Apply a cold compress to any bump or swelling for 20 minutes.", detail: "Wrap ice in a cloth. This reduces swelling." },
          { text: "If there is a scalp wound, apply gentle pressure with a clean cloth to control bleeding.", detail: "Scalp wounds can bleed heavily even when minor." },
          { text: "Monitor the person closely for at least 24 hours for worsening symptoms.", detail: "Watch for: increasing confusion, repeated vomiting, worsening headache, seizures, unequal pupils." },
          { text: "Do NOT allow the person to take aspirin or blood thinners.", detail: "These can worsen bleeding inside the skull." },
          { text: "If the person becomes drowsy, wake them every 1–2 hours to check awareness.", detail: "Ask them their name, where they are, and what happened." },
          { text: "If the person is unconscious and breathing, place in recovery position.", detail: "Support the head and neck. If not breathing, begin CPR." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 15. ELECTRIC SHOCK
  // ──────────────────────────────────────────────
  electricShock: {
    id: "electricShock",
    title: "Electric Shock",
    icon: "⚡",
    category: "emergency",
    keywords: ["electric shock", "electrocution", "electricity", "electrical", "shock", "power", "live wire"],
    followUpQuestions: [
      {
        id: "source",
        question: "What was the source of electricity?",
        options: ["Household appliance/outlet", "Industrial/high voltage", "Lightning strike", "Downed power line"]
      },
      {
        id: "status",
        question: "Is the person still in contact with the electrical source?",
        options: ["Yes, still touching it", "No, separated from it"]
      }
    ],
    treatments: {
      default: {
        title: "Electric Shock First Aid",
        warning: "DANGER! Do NOT touch someone still in contact with electricity! Turn off the power source first!",
        steps: [
          { text: "Do NOT touch the person if they are still in contact with the electrical source!", detail: "You will also be electrocuted." },
          { text: "Turn off the power at the mains/circuit breaker if possible.", detail: "If the source is a cord, unplug it (if safe to do so)." },
          { text: "If you cannot turn off the power, use a dry, non-conducting object to separate the person from the source.", detail: "Use dry wood (broom handle), rubber, rope, or thick dry cloth. Stand on dry ground." },
          { text: "For downed power lines, stay at least 10 meters (33 feet) away.", detail: "Call the power company and emergency services. Do NOT approach." },
          { text: "Once safe to touch the person, call emergency services.", detail: "All electric shock victims should be evaluated medically." },
          { text: "Check for breathing and pulse. Begin CPR if needed.", detail: "Electricity can stop the heart. CPR can be lifesaving." },
          { text: "Look for and treat burns at entry and exit points.", detail: "Cool burns with running water for 20 minutes." },
          { text: "Do not move the person unless they're in immediate danger.", detail: "Electric shock can cause falls and spinal injuries." },
          { text: "Keep the person warm and monitor until help arrives.", detail: "Watch for delayed symptoms: irregular heartbeat, muscle pain, confusion." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 16. SPRAINS AND STRAINS
  // ──────────────────────────────────────────────
  sprains: {
    id: "sprains",
    title: "Sprains and Strains",
    icon: "🦵",
    category: "injury",
    keywords: ["sprain", "strain", "twisted", "ankle", "wrist", "knee", "pulled muscle", "ligament", "swollen joint", "twisted ankle"],
    followUpQuestions: [
      {
        id: "location",
        question: "Where is the sprain/strain?",
        options: ["Ankle", "Wrist", "Knee", "Shoulder", "Back/Neck", "Other"]
      },
      {
        id: "severity",
        question: "How severe is it?",
        options: ["Mild (slight pain, can still move)", "Moderate (swelling, painful to move)", "Severe (unable to bear weight, significant swelling)"]
      }
    ],
    treatments: {
      default: {
        title: "Sprain/Strain First Aid — R.I.C.E. Method",
        warning: "Seek medical attention if you cannot bear weight, the joint looks deformed, or pain is severe.",
        steps: [
          { text: "REST — Stop using the injured area immediately.", detail: "Do not try to 'walk it off.' Rest prevents further injury." },
          { text: "ICE — Apply ice wrapped in a cloth to the area for 20 minutes every 2–3 hours.", detail: "Never apply ice directly to skin. Use a bag of frozen peas as an alternative." },
          { text: "COMPRESSION — Wrap the area with an elastic bandage.", detail: "Wrap firmly but not too tightly. If you feel numbness, tingling, or increased pain, loosen it." },
          { text: "ELEVATION — Raise the injured area above heart level when possible.", detail: "Use pillows or cushions. This helps reduce swelling." },
          { text: "Take over-the-counter pain relief if needed (ibuprofen recommended).", detail: "Ibuprofen also helps reduce inflammation. Follow package directions." },
          { text: "Avoid HARM for the first 72 hours: Heat, Alcohol, Running, Massage.", detail: "These can increase swelling and bleeding in the tissue." },
          { text: "After 48–72 hours, gentle movement can begin if pain allows.", detail: "Slowly start moving the joint through its range of motion." },
          { text: "Seek medical attention if pain doesn't improve in a few days.", detail: "An X-ray may be needed to rule out a fracture." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 17. INSECT BITES AND STINGS
  // ──────────────────────────────────────────────
  insectBites: {
    id: "insectBites",
    title: "Insect Bites and Stings",
    icon: "🐝",
    category: "injury",
    keywords: ["insect bite", "bee sting", "wasp", "mosquito", "spider bite", "tick", "ant bite", "sting", "bite", "bug bite"],
    followUpQuestions: [
      {
        id: "type",
        question: "What type of insect was it?",
        options: ["Bee/Wasp", "Spider", "Tick", "Mosquito/Ant", "Scorpion", "Unknown"]
      },
      {
        id: "reaction",
        question: "What is the reaction?",
        options: ["Local pain/swelling only", "Large area of swelling", "Difficulty breathing / Widespread rash", "Fever/flu-like symptoms"]
      }
    ],
    treatments: {
      default: {
        title: "Insect Bite/Sting First Aid",
        warning: "If there are signs of severe allergic reaction (difficulty breathing, face swelling, dizziness), use EpiPen if available and call emergency services!",
        steps: [
          { text: "Move away from the area to avoid more stings/bites.", detail: "Bees release chemicals that attract more bees when they sting." },
          { text: "For bee stings: Remove the stinger by scraping with a flat edge (credit card).", detail: "Do NOT use tweezers — squeezing can inject more venom." },
          { text: "For tick bites: Remove the tick with fine-tipped tweezers, grasping as close to the skin as possible.", detail: "Pull steadily upward. Don't twist or squeeze the body." },
          { text: "Wash the bite/sting area with soap and water.", detail: "This helps prevent infection." },
          { text: "Apply a cold compress or ice pack wrapped in cloth for 10–15 minutes.", detail: "This reduces swelling and pain." },
          { text: "Apply anti-itch cream (hydrocortisone) or take an antihistamine for itching.", detail: "Calamine lotion also works well for itching." },
          { text: "Keep the area clean and avoid scratching.", detail: "Scratching can break the skin and cause infection." },
          { text: "Watch for signs of infection: increasing redness, warmth, pus, red streaks.", detail: "See a doctor if infection signs develop." },
          { text: "For spider bites or scorpion stings, seek medical attention.", detail: "Some spiders and scorpions are venomous. Try to identify the insect if possible." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 18. EYE INJURY
  // ──────────────────────────────────────────────
  eyeInjury: {
    id: "eyeInjury",
    title: "Eye Injury",
    icon: "👁️",
    category: "injury",
    keywords: ["eye injury", "eye", "something in eye", "chemical in eye", "foreign object eye", "eye pain", "vision", "blurred vision"],
    followUpQuestions: [
      {
        id: "type",
        question: "What type of eye injury?",
        options: ["Foreign object (dust, metal, glass)", "Chemical splash", "Blow/impact to eye", "Cut/scratch on eye", "Flash burn (welding, UV)"]
      }
    ],
    treatments: {
      default: {
        title: "Eye Injury First Aid",
        warning: "For chemical burns in the eye, flush immediately for 20+ minutes! For embedded objects, do NOT remove them!",
        steps: [
          { text: "Do NOT rub the eye — this can cause more damage.", detail: "Keep hands away from the eye." },
          { text: "For small loose particles: Blink several times to try to flush it out with tears.", detail: "Pull the upper eyelid over the lower lid to help dislodge particles." },
          { text: "If blinking doesn't work, rinse with clean water or saline solution.", detail: "Use an eyecup or tilt head with injured eye down under gentle running water." },
          { text: "For chemical splashes: Flush the eye with clean water for at least 20 minutes.", detail: "Hold the eyelid open. Direct water from inner corner outward to avoid contaminating the other eye." },
          { text: "For embedded objects (metal, glass): Do NOT try to remove them.", detail: "Cover the eye with a paper cup or similar to protect it. Cover both eyes to prevent movement." },
          { text: "For a blow to the eye: Apply a cold compress gently without pressing.", detail: "Watch for vision changes, bleeding, or increasing pain." },
          { text: "Do NOT apply pressure to an injured eye.", detail: "Even gentle pressure can worsen certain injuries." },
          { text: "Seek medical attention for all eye injuries except minor dust particles.", detail: "Even small scratches on the cornea need professional evaluation." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 19. FAINTING
  // ──────────────────────────────────────────────
  fainting: {
    id: "fainting",
    title: "Fainting",
    icon: "😵",
    category: "emergency",
    keywords: ["fainting", "fainted", "passed out", "unconscious", "dizzy", "lightheaded", "blackout", "collapse"],
    followUpQuestions: [
      {
        id: "status",
        question: "What is the person's current status?",
        options: ["About to faint (feeling dizzy)", "Has fainted and is on the ground", "Has regained consciousness"]
      },
      {
        id: "duration",
        question: "How long were/have they been unconscious?",
        options: ["Less than 1 minute", "1–5 minutes", "More than 5 minutes", "Still unconscious"]
      }
    ],
    treatments: {
      default: {
        title: "Fainting First Aid",
        warning: "If the person doesn't regain consciousness within 1–2 minutes, call emergency services.",
        steps: [
          { text: "If the person feels faint, help them lie down or sit with head between knees.", detail: "This increases blood flow to the brain." },
          { text: "If they have fainted, lay them on their back.", detail: "Check for breathing first." },
          { text: "Raise their legs about 12 inches (30 cm) above heart level.", detail: "Use a chair, cushion, or your knees to prop up their legs." },
          { text: "Loosen any tight clothing — belts, collars, ties.", detail: "Ensure they can breathe easily." },
          { text: "Ensure fresh air — open windows, move crowds away.", detail: "Heat and poor ventilation can contribute to fainting." },
          { text: "If they don't regain consciousness within 1–2 minutes, call emergency services.", detail: "Place them in the recovery position if they're breathing." },
          { text: "When they regain consciousness, keep them lying down for 10–15 minutes.", detail: "Sitting up too quickly can cause them to faint again." },
          { text: "Offer water once they are fully alert.", detail: "Dehydration is a common cause of fainting." },
          { text: "Advise them to see a doctor, especially for repeated fainting.", detail: "Fainting can indicate heart conditions or other serious issues." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 20. ASTHMA ATTACK
  // ──────────────────────────────────────────────
  asthmaAttack: {
    id: "asthmaAttack",
    title: "Asthma Attack",
    icon: "🫁",
    category: "emergency",
    keywords: ["asthma", "asthma attack", "wheezing", "breathing difficulty", "inhaler", "bronchospasm", "tight chest", "shortness of breath"],
    followUpQuestions: [
      {
        id: "severity",
        question: "How severe is the attack?",
        options: ["Mild (can talk, slightly breathless)", "Moderate (difficulty speaking in sentences)", "Severe (gasping, lips turning blue, barely speaking)"]
      },
      {
        id: "inhaler",
        question: "Does the person have a reliever inhaler (usually blue)?",
        options: ["Yes", "No"]
      }
    ],
    treatments: {
      default: {
        title: "Asthma Attack First Aid",
        warning: "Call emergency services if: lips/fingers turn blue, the person cannot speak, the inhaler isn't working, or the person is getting worse.",
        steps: [
          { text: "Help the person sit upright in a comfortable position.", detail: "Sitting up opens the airways. Don't let them lie down." },
          { text: "Help them use their reliever inhaler (usually blue) — 1 puff every 30–60 seconds, up to 10 puffs.", detail: "If they have a spacer, use it — it delivers medicine more effectively." },
          { text: "Keep them calm. Encourage slow, steady breathing.", detail: "Panic worsens the attack. Breathe with them to help set a rhythm." },
          { text: "Loosen any tight clothing around their neck and chest.", detail: "Allow maximum chest expansion." },
          { text: "If there is no improvement after 10 puffs, call emergency services.", detail: "Repeat 10 puffs every 10 minutes while waiting for help." },
          { text: "If the person is not responding to their inhaler and turning blue, call emergency services NOW.", detail: "This is a life-threatening emergency." },
          { text: "Stay with the person until they recover or help arrives.", detail: "Monitor their breathing continuously." },
          { text: "After the attack, advise the person to see their doctor.", detail: "Their treatment plan may need adjustment." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 21. CPR (Cardiopulmonary Resuscitation)
  // ──────────────────────────────────────────────
  cpr: {
    id: "cpr",
    title: "CPR / Unresponsive Person",
    icon: "🫀",
    category: "emergency",
    keywords: ["cpr", "not breathing", "heart stopped", "unresponsive", "no pulse", "cardiac arrest", "resuscitation", "unconscious not breathing"],
    followUpQuestions: [
      {
        id: "age",
        question: "What is the approximate age of the person?",
        options: ["Adult (12+ years)", "Child (1–12 years)", "Infant (under 1 year)"]
      },
      {
        id: "breathing",
        question: "Is the person breathing?",
        options: ["Not breathing at all", "Occasional gasps only", "Breathing normally"]
      }
    ],
    treatments: {
      default: {
        title: "CPR — Adult",
        warning: "If the person is not breathing or only gasping, START CPR IMMEDIATELY! Every second without oxygen damages the brain.",
        steps: [
          { text: "Check for danger around you. Ensure the area is safe.", detail: "Don't become a second victim." },
          { text: "Tap the person's shoulders firmly and shout 'Are you okay?'", detail: "Check for any response — eyes opening, speech, or movement." },
          { text: "If no response, call emergency services immediately (or have someone else call).", detail: "Put the phone on speaker so you can start CPR while talking to dispatch." },
          { text: "Check for breathing: Look at the chest, listen, and feel for breath for no more than 10 seconds.", detail: "Occasional gasps are NOT normal breathing." },
          { text: "If not breathing: Begin chest compressions. Place the heel of one hand on the center of the chest.", detail: "Put your other hand on top and interlock your fingers." },
          { text: "Push hard and fast: Compress at least 2 inches (5 cm) deep, at a rate of 100–120 per minute.", detail: "Think of the beat of 'Stayin' Alive' by the Bee Gees for the correct rhythm." },
          { text: "After 30 compressions, give 2 rescue breaths.", detail: "Tilt the head back, lift the chin, pinch the nose, and blow into the mouth for 1 second each. Watch for chest rise." },
          { text: "Continue cycles of 30 compressions and 2 breaths.", detail: "Do not stop unless: the person starts breathing, a trained responder takes over, or you are too exhausted." },
          { text: "If an AED (defibrillator) arrives, use it immediately.", detail: "Turn it on and follow the voice instructions. Resume CPR between shocks." },
          { text: "If you are untrained or uncomfortable with rescue breaths, do hands-only CPR.", detail: "Continuous chest compressions without breaths are still life-saving." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 22. ROAD ACCIDENT
  // ──────────────────────────────────────────────
  roadAccident: {
    id: "roadAccident",
    title: "Road / Vehicle Accident",
    icon: "🚗",
    category: "emergency",
    keywords: ["road accident", "car accident", "vehicle accident", "crash", "collision", "hit by car", "traffic accident", "motorcycle accident"],
    followUpQuestions: [
      {
        id: "severity",
        question: "What is the situation?",
        options: ["Minor injuries, people conscious", "Serious injuries, people trapped", "Someone is unconscious", "Multiple casualties"]
      },
      {
        id: "hazards",
        question: "Are there immediate hazards?",
        options: ["Fuel leak/fire risk", "Traffic danger", "Fallen power lines", "No immediate hazards"]
      }
    ],
    treatments: {
      default: {
        title: "Road Accident First Aid",
        warning: "CALL EMERGENCY SERVICES IMMEDIATELY! Ensure your own safety first — do not rush into traffic or near hazards.",
        steps: [
          { text: "Ensure your own safety first. Park away from the scene and turn on hazard lights.", detail: "Use warning triangles if available. Wear a reflective vest if you have one." },
          { text: "Call emergency services and describe the location, number of casualties, and hazards.", detail: "Be specific about location — use landmarks or GPS coordinates." },
          { text: "Do NOT move injured people unless there is immediate danger (fire, explosion).", detail: "Moving someone with a spinal injury can cause permanent paralysis." },
          { text: "Turn off the ignition of any crashed vehicles if safe to do so.", detail: "This reduces fire risk. Do NOT smoke near the scene." },
          { text: "Check each person: Are they conscious? Breathing? Bleeding?", detail: "Prioritize: 1) Not breathing, 2) Severe bleeding, 3) Unconscious, 4) Other injuries." },
          { text: "For someone not breathing: Begin CPR immediately.", detail: "See CPR instructions if needed." },
          { text: "For severe bleeding: Apply direct pressure with cloth and do not remove it.", detail: "See Bleeding instructions for detailed steps." },
          { text: "For someone unconscious but breathing: Place in recovery position, supporting their head.", detail: "Keep their airway open and monitor breathing." },
          { text: "Keep all injured people warm with blankets or coats.", detail: "Shock and exposure are real risks. Reassure and comfort everyone." },
          { text: "Do NOT give food, water, or medication to seriously injured people.", detail: "They may need surgery. Give comfort and reassurance instead." },
          { text: "Note and share important details with paramedics when they arrive.", detail: "What happened, what injuries you found, what first aid you gave, any changes in condition." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 23. DIABETIC EMERGENCY
  // ──────────────────────────────────────────────
  diabeticEmergency: {
    id: "diabeticEmergency",
    title: "Diabetic Emergency",
    icon: "💉",
    category: "emergency",
    keywords: ["diabetes", "diabetic", "low blood sugar", "high blood sugar", "hypoglycemia", "hyperglycemia", "insulin", "sugar"],
    followUpQuestions: [
      {
        id: "symptoms",
        question: "What symptoms does the person have?",
        options: ["Shaking, sweating, confusion, hungry (low sugar)", "Excessive thirst, frequent urination, fruity breath (high sugar)", "Unconscious/unresponsive"]
      },
      {
        id: "known",
        question: "Is the person known to have diabetes?",
        options: ["Yes", "No", "Don't know"]
      }
    ],
    treatments: {
      default: {
        title: "Diabetic Emergency First Aid",
        warning: "If the person is unconscious, DO NOT try to give food or drink! Call emergency services immediately.",
        steps: [
          { text: "If the person is conscious and you suspect LOW blood sugar (shaking, sweating, confusion):", detail: "Low blood sugar is more immediately dangerous. When in doubt, treat for low sugar." },
          { text: "Give them something sugary quickly: fruit juice, regular soda, glucose tablets, or sugar.", detail: "About 15–20 grams of fast-acting sugar. Avoid diet drinks — they don't contain sugar." },
          { text: "Wait 10–15 minutes and check if they improve.", detail: "If symptoms persist, give another dose of sugar." },
          { text: "Once they feel better, have them eat a snack with protein/complex carbs.", detail: "A sandwich or crackers with cheese help sustain blood sugar levels." },
          { text: "If the person is unconscious or unable to swallow, call emergency services.", detail: "DO NOT put food or liquid in an unconscious person's mouth." },
          { text: "Place an unconscious person in the recovery position.", detail: "Keep their airway clear and monitor breathing." },
          { text: "If the person has a glucagon kit, help them use it (or use it for them if trained).", detail: "Glucagon is an injection that raises blood sugar. Follow the kit instructions." },
          { text: "Stay with the person until they recover or emergency services arrive.", detail: "Monitor their level of consciousness and breathing." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 24. WOUND CARE / CUTS AND SCRAPES
  // ──────────────────────────────────────────────
  wounds: {
    id: "wounds",
    title: "Wounds, Cuts and Scrapes",
    icon: "🩹",
    category: "injury",
    keywords: ["wound", "cut", "scrape", "scratch", "abrasion", "laceration", "graze", "minor injury", "skin tear"],
    followUpQuestions: [
      {
        id: "type",
        question: "What type of wound?",
        options: ["Minor cut/scrape", "Deep cut (may need stitches)", "Puncture wound", "Skin tear/flap"]
      },
      {
        id: "cause",
        question: "What caused the wound?",
        options: ["Sharp object (knife, glass)", "Fall/scrape", "Nail/thorn/needle", "Animal/human bite", "Rust/dirty object"]
      }
    ],
    treatments: {
      default: {
        title: "Wound Care First Aid",
        warning: "Seek medical attention for: deep wounds, wounds that won't stop bleeding, bites, puncture wounds, or wounds from dirty/rusty objects (tetanus risk).",
        steps: [
          { text: "Wash your hands thoroughly before treating the wound.", detail: "Use soap and water or hand sanitizer to prevent infection." },
          { text: "Stop the bleeding: Apply gentle pressure with a clean cloth for a few minutes.", detail: "Most minor cuts stop bleeding on their own within a few minutes." },
          { text: "Clean the wound gently under clean running water for 5 minutes.", detail: "Remove any visible dirt or debris. Use tweezers sterilized with alcohol to remove particles if needed." },
          { text: "Do NOT use hydrogen peroxide, iodine, or alcohol directly on the wound.", detail: "These can damage tissue and slow healing." },
          { text: "Apply a thin layer of antibiotic ointment if available.", detail: "This helps prevent infection and keeps the wound moist for healing." },
          { text: "Cover the wound with a sterile bandage or adhesive strip.", detail: "Change the dressing daily or when it gets wet/dirty." },
          { text: "For deeper cuts that gape open, use butterfly closures or seek medical help for stitches.", detail: "Stitches are most effective within 6–8 hours of injury." },
          { text: "Watch for signs of infection over the next few days.", detail: "Redness, warmth, swelling, pus, red streaks, or fever mean you need medical attention." },
          { text: "Check tetanus vaccination status — get a booster if it's been over 5 years for dirty wounds.", detail: "Especially important for puncture wounds and wounds from rusty objects." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 25. BACK / SPINAL INJURY
  // ──────────────────────────────────────────────
  spinalInjury: {
    id: "spinalInjury",
    title: "Back / Spinal Injury",
    icon: "🔙",
    category: "emergency",
    keywords: ["back injury", "spinal injury", "spine", "neck injury", "paralysis", "can't move legs", "back pain after fall", "spinal cord"],
    followUpQuestions: [
      {
        id: "cause",
        question: "What caused the injury?",
        options: ["Fall from height", "Vehicle accident", "Diving accident", "Heavy impact to back/neck", "Sports injury"]
      },
      {
        id: "symptoms",
        question: "What symptoms are present?",
        options: ["Back/neck pain", "Numbness/tingling in limbs", "Can't move arms or legs", "Loss of bladder/bowel control", "Unconscious"]
      }
    ],
    treatments: {
      default: {
        title: "Spinal Injury First Aid",
        warning: "DO NOT MOVE THE PERSON unless there is immediate danger! Improper movement can cause permanent paralysis.",
        steps: [
          { text: "Call emergency services IMMEDIATELY.", detail: "Tell them you suspect a spinal injury. Paramedics have specialized equipment." },
          { text: "DO NOT move the person. Keep them absolutely still.", detail: "Even small movements can worsen a spinal injury." },
          { text: "If you must stabilize the head, hold it gently in the position found.", detail: "Place your hands on either side of the head to prevent any movement." },
          { text: "Do NOT try to straighten the person or roll them.", detail: "Only trained professionals should move someone with a suspected spinal injury." },
          { text: "If the person is wearing a helmet, do NOT remove it.", detail: "Removing a helmet incorrectly can worsen neck injuries." },
          { text: "If the person is not breathing and you must provide CPR:", detail: "Use the jaw-thrust maneuver instead of head-tilt to open the airway." },
          { text: "Keep the person warm with blankets placed over them (not under).", detail: "Do not lift them to place blankets underneath." },
          { text: "Talk to the person (even if unconscious) and keep them calm.", detail: "Tell them not to move and that help is on the way." },
          { text: "Monitor breathing and consciousness until paramedics arrive.", detail: "Be prepared to provide CPR if breathing stops." }
        ]
      }
    }
  }
};

// ──────────────────────────────────────────────────────
// Translation dictionaries for language support
// ──────────────────────────────────────────────────────
const translations = {
  en: {
    appName: "RapidAid",
    tagline: "Instant First Aid Guidance When Every Second Counts",
    searchPlaceholder: "Describe symptoms or type of injury...",
    commonEmergencies: "Common Emergencies",
    callAmbulance: "Call Ambulance",
    shareLocation: "Share My Location",
    voiceInput: "Voice Input",
    stepByStep: "Step-by-Step Instructions",
    warning: "Warning",
    backToHome: "Back to Home",
    followUpTitle: "Help us understand better",
    getInstructions: "Get First Aid Instructions",
    emergencyDisclaimer: "This app provides general first aid guidance only. Always call emergency services for serious injuries. This is NOT a substitute for professional medical care.",
    offlineReady: "Offline mode available",
    onlineStatus: "Online",
    offlineStatus: "Offline",
    languageLabel: "Language",
    speakInstructions: "Read aloud",
    stopSpeaking: "Stop reading",
    step: "Step",
    important: "Important"
  },
  es: {
    appName: "RapidAid",
    tagline: "Guía Instantánea de Primeros Auxilios Cuando Cada Segundo Cuenta",
    searchPlaceholder: "Describa los síntomas o tipo de lesión...",
    commonEmergencies: "Emergencias Comunes",
    callAmbulance: "Llamar Ambulancia",
    shareLocation: "Compartir Mi Ubicación",
    voiceInput: "Entrada de Voz",
    stepByStep: "Instrucciones Paso a Paso",
    warning: "Advertencia",
    backToHome: "Volver al Inicio",
    followUpTitle: "Ayúdanos a entender mejor",
    getInstructions: "Obtener Instrucciones de Primeros Auxilios",
    emergencyDisclaimer: "Esta aplicación proporciona solo guía general de primeros auxilios. Siempre llame a los servicios de emergencia para lesiones graves. Esto NO es un sustituto de la atención médica profesional.",
    offlineReady: "Modo sin conexión disponible",
    onlineStatus: "En línea",
    offlineStatus: "Sin conexión",
    languageLabel: "Idioma",
    speakInstructions: "Leer en voz alta",
    stopSpeaking: "Dejar de leer",
    step: "Paso",
    important: "Importante"
  },
  hi: {
    appName: "RapidAid",
    tagline: "जब हर सेकंड मायने रखता है, तुरंत प्राथमिक चिकित्सा मार्गदर्शन",
    searchPlaceholder: "लक्षण या चोट का प्रकार बताएं...",
    commonEmergencies: "सामान्य आपातकालीन स्थितियाँ",
    callAmbulance: "एम्बुलेंस बुलाएं",
    shareLocation: "मेरा स्थान साझा करें",
    voiceInput: "आवाज़ इनपुट",
    stepByStep: "चरण-दर-चरण निर्देश",
    warning: "चेतावनी",
    backToHome: "होम पर वापस जाएं",
    followUpTitle: "हमें बेहतर समझने में मदद करें",
    getInstructions: "प्राथमिक चिकित्सा निर्देश प्राप्त करें",
    emergencyDisclaimer: "यह ऐप केवल सामान्य प्राथमिक चिकित्सा मार्गदर्शन प्रदान करता है। गंभीर चोटों के लिए हमेशा आपातकालीन सेवाओं को कॉल करें।",
    offlineReady: "ऑफ़लाइन मोड उपलब्ध",
    onlineStatus: "ऑनलाइन",
    offlineStatus: "ऑफ़लाइन",
    languageLabel: "भाषा",
    speakInstructions: "ज़ोर से पढ़ें",
    stopSpeaking: "पढ़ना बंद करें",
    step: "चरण",
    important: "महत्वपूर्ण"
  },
  ta: {
    appName: "RapidAid",
    tagline: "ஒவ்வொரு நொடியும் முக்கியமான போது உடனடி முதலுதவி வழிகாட்டுதல்",
    searchPlaceholder: "அறிகுறிகள் அல்லது காயத்தின் வகையை விவரிக்கவும்...",
    commonEmergencies: "பொதுவான அவசரநிலைகள்",
    callAmbulance: "ஆம்புலன்ஸ் அழைக்கவும்",
    shareLocation: "என் இருப்பிடத்தைப் பகிரவும்",
    voiceInput: "குரல் உள்ளீடு",
    stepByStep: "படிப்படியான வழிமுறைகள்",
    warning: "எச்சரிக்கை",
    backToHome: "முகப்புக்குத் திரும்பு",
    followUpTitle: "நன்றாகப் புரிந்துகொள்ள உதவுங்கள்",
    getInstructions: "முதலுதவி வழிமுறைகளைப் பெறவும்",
    emergencyDisclaimer: "இந்த செயலி பொதுவான முதலுதவி வழிகாட்டுதலை மட்டுமே வழங்குகிறது। தீவிர காயங்களுக்கு எப்போதும் அவசர சேவைகளை அழைக்கவும்.",
    offlineReady: "ஆஃப்லைன் பயன்முறை கிடைக்கிறது",
    onlineStatus: "ஆன்லைன்",
    offlineStatus: "ஆஃப்லைன்",
    languageLabel: "மொழி",
    speakInstructions: "சத்தமாகப் படிக்கவும்",
    stopSpeaking: "படிப்பதை நிறுத்தவும்",
    step: "படி",
    important: "முக்கியம்"
  },
  fr: {
    appName: "RapidAid",
    tagline: "Guide de Premiers Secours Instantané Quand Chaque Seconde Compte",
    searchPlaceholder: "Décrivez les symptômes ou le type de blessure...",
    commonEmergencies: "Urgences Courantes",
    callAmbulance: "Appeler une Ambulance",
    shareLocation: "Partager Ma Position",
    voiceInput: "Entrée Vocale",
    stepByStep: "Instructions Étape par Étape",
    warning: "Avertissement",
    backToHome: "Retour à l'Accueil",
    followUpTitle: "Aidez-nous à mieux comprendre",
    getInstructions: "Obtenir les Instructions de Premiers Secours",
    emergencyDisclaimer: "Cette application fournit uniquement des conseils généraux de premiers secours. Appelez toujours les services d'urgence pour les blessures graves.",
    offlineReady: "Mode hors ligne disponible",
    onlineStatus: "En ligne",
    offlineStatus: "Hors ligne",
    languageLabel: "Langue",
    speakInstructions: "Lire à voix haute",
    stopSpeaking: "Arrêter la lecture",
    step: "Étape",
    important: "Important"
  }
};

// Export for use in other files (works with both module and script tag)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { firstAidDatabase, translations };
}
=======
// ============================================================
// RapidAid - First Aid Database
// Comprehensive database of symptoms, follow-up questions,
// and step-by-step first aid instructions
// ============================================================

const firstAidDatabase = {

  // ──────────────────────────────────────────────
  // 1. BLEEDING
  // ──────────────────────────────────────────────
  bleeding: {
    id: "bleeding",
    title: "Bleeding",
    icon: "🩸",
    category: "injury",
    keywords: ["bleeding", "blood", "cut", "wound", "laceration", "gash", "hemorrhage", "blood loss"],
    followUpQuestions: [
      {
        id: "severity",
        question: "How severe is the bleeding?",
        options: ["Minor (small cut/scrape)", "Moderate (steady flow)", "Severe (heavy/spurting blood)"]
      },
      {
        id: "location",
        question: "Where is the bleeding from?",
        options: ["Head/Face", "Arm/Hand", "Leg/Foot", "Chest/Abdomen", "Nose", "Mouth"]
      },
      {
        id: "cause",
        question: "What caused the bleeding?",
        options: ["Cut by sharp object", "Fall/Impact", "Animal bite", "Puncture wound", "Unknown/Other"]
      }
    ],
    treatments: {
      default: {
        title: "General Bleeding First Aid",
        warning: "If bleeding is severe or won't stop after 10 minutes of pressure, call emergency services immediately!",
        steps: [
          { text: "Ensure your safety first. Wear gloves if available to prevent infection.", detail: "If no gloves, use a clean plastic bag or multiple layers of cloth." },
          { text: "Apply direct pressure to the wound using a clean cloth or bandage.", detail: "Press firmly and steadily. Do not lift the cloth to check — this disrupts clot formation." },
          { text: "If blood soaks through, add more layers on top — do NOT remove the first cloth.", detail: "Removing it will disrupt any clotting that has started." },
          { text: "Elevate the injured area above heart level if possible.", detail: "This helps reduce blood flow to the wound." },
          { text: "Maintain pressure for at least 10–15 minutes without interruption.", detail: "Use a bandage to hold the cloth in place if needed." },
          { text: "Once bleeding slows, secure the dressing with a bandage or tape.", detail: "Do not wrap too tightly — check for circulation in fingers/toes." },
          { text: "Keep the person calm, warm, and lying down if possible.", detail: "This helps prevent shock." },
          { text: "Monitor the person until medical help arrives.", detail: "Watch for signs of shock: pale skin, rapid breathing, confusion." }
        ]
      },
      severe: {
        title: "Severe Bleeding Emergency",
        warning: "CALL EMERGENCY SERVICES IMMEDIATELY! Severe blood loss can be life-threatening within minutes.",
        steps: [
          { text: "Call emergency services (ambulance) right away or have someone else call.", detail: "Every second counts with severe bleeding." },
          { text: "Apply firm, direct pressure with a clean cloth, towel, or clothing.", detail: "Use both hands if needed. Push hard and don't let go." },
          { text: "If bleeding is from a limb and won't stop, apply a tourniquet 2–3 inches above the wound.", detail: "Use a belt, tie, or torn cloth. Twist tight until bleeding stops. Note the time applied." },
          { text: "DO NOT remove any objects embedded in the wound.", detail: "Apply pressure around the object, not directly on it." },
          { text: "Lay the person down and elevate their legs (unless leg is injured).", detail: "This helps maintain blood flow to vital organs." },
          { text: "Keep the person warm with a blanket or coat.", detail: "Blood loss causes body temperature to drop." },
          { text: "Do NOT give the person anything to eat or drink.", detail: "They may need surgery, and food/liquid can cause complications." },
          { text: "Keep talking to the person and keep them conscious if possible.", detail: "Monitor breathing and pulse until help arrives." }
        ]
      },
      nosebleed: {
        title: "Nosebleed First Aid",
        warning: "If nosebleed lasts more than 20 minutes or follows a head injury, seek medical help.",
        steps: [
          { text: "Have the person sit upright and lean slightly forward.", detail: "Leaning forward prevents blood from going down the throat." },
          { text: "Pinch the soft part of the nose firmly with thumb and index finger.", detail: "Pinch just below the bony bridge, not at the tip." },
          { text: "Hold the pinch continuously for 10–15 minutes.", detail: "Do NOT release to check if bleeding has stopped." },
          { text: "Breathe through the mouth while pinching the nose.", detail: "Stay calm and breathe slowly." },
          { text: "Apply a cold compress or ice pack to the bridge of the nose.", detail: "Wrap ice in a cloth — don't apply directly to skin." },
          { text: "After bleeding stops, avoid blowing nose for several hours.", detail: "Blowing can dislodge the clot and restart bleeding." },
          { text: "If bleeding restarts, repeat the pinching for another 15 minutes.", detail: "Seek medical help if it doesn't stop after the second attempt." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 2. BURNS
  // ──────────────────────────────────────────────
  burns: {
    id: "burns",
    title: "Burns",
    icon: "🔥",
    category: "injury",
    keywords: ["burn", "burns", "scalding", "scald", "fire", "hot", "thermal", "steam burn", "sunburn"],
    followUpQuestions: [
      {
        id: "type",
        question: "What type of burn is it?",
        options: ["Heat/Fire burn", "Hot liquid/Steam (scald)", "Chemical burn", "Electrical burn", "Sunburn"]
      },
      {
        id: "severity",
        question: "How does the burn look?",
        options: ["Red skin, no blisters (1st degree)", "Blisters present, very painful (2nd degree)", "White/charred skin, may be numb (3rd degree)"]
      },
      {
        id: "size",
        question: "How large is the burn area?",
        options: ["Smaller than palm of hand", "Larger than palm but less than arm", "Large area (whole limb or more)"]
      }
    ],
    treatments: {
      default: {
        title: "General Burn First Aid",
        warning: "For chemical, electrical, or large/deep burns, call emergency services immediately!",
        steps: [
          { text: "Remove the person from the source of the burn safely.", detail: "Ensure the area is safe before approaching." },
          { text: "Cool the burn under cool (not cold/ice) running water for at least 20 minutes.", detail: "Start within the first 3 hours if possible. This is the single most effective first aid for burns." },
          { text: "Remove any clothing or jewelry near the burn ONLY if it's not stuck to the skin.", detail: "Cut around stuck clothing. Do NOT pull anything off the burn." },
          { text: "Do NOT apply ice, butter, toothpaste, or any home remedies.", detail: "These can worsen the burn and increase risk of infection." },
          { text: "After cooling, cover the burn loosely with a clean, non-fluffy material.", detail: "Use cling film (plastic wrap) or a clean plastic bag as a sterile cover." },
          { text: "Do NOT pop any blisters — they protect against infection.", detail: "If blisters break on their own, keep the area clean." },
          { text: "Give over-the-counter pain relief if available (ibuprofen or paracetamol).", detail: "Follow dosage instructions on the packaging." },
          { text: "Keep the person warm (cover unburned areas) and give small sips of water.", detail: "Burns cause fluid loss. Watch for signs of shock." },
          { text: "Seek medical attention for burns larger than the palm, on the face, hands, feet, or genitals.", detail: "Also seek help for any burn in a child or elderly person." }
        ]
      },
      chemical: {
        title: "Chemical Burn First Aid",
        warning: "CALL EMERGENCY SERVICES! Chemical burns can continue to damage tissue.",
        steps: [
          { text: "Call emergency services immediately.", detail: "Try to identify the chemical involved." },
          { text: "Protect yourself — wear gloves and avoid touching the chemical.", detail: "Don't become a second victim." },
          { text: "Remove contaminated clothing carefully.", detail: "Cut clothes off if necessary. Avoid spreading the chemical." },
          { text: "Flush the area with large amounts of clean running water for at least 20 minutes.", detail: "Use a gentle stream, not high pressure. Direct water away from unaffected skin." },
          { text: "Do NOT try to neutralize the chemical.", detail: "Adding another chemical can cause a dangerous reaction." },
          { text: "Cover the area loosely with a clean, dry dressing.", detail: "Do not use cotton wool — fibers can stick to the burn." },
          { text: "If the chemical is in the eyes, flush eyes with clean water for at least 20 minutes.", detail: "Hold eyelids open and let water run from inner corner outward." },
          { text: "Monitor for shock and keep the person comfortable until help arrives.", detail: "Keep them warm and reassured." }
        ]
      },
      electrical: {
        title: "Electrical Burn First Aid",
        warning: "DANGER! Do NOT touch the person if they're still in contact with the electrical source!",
        steps: [
          { text: "Do NOT touch the person until the power source is turned off.", detail: "Switch off the power at the mains if possible." },
          { text: "If you cannot turn off the power, use a non-conducting object to separate the person from the source.", detail: "Use dry wood, rubber, or plastic. NEVER use anything wet or metal." },
          { text: "Call emergency services immediately.", detail: "Electrical burns are often deeper than they appear on the surface." },
          { text: "Check for breathing and pulse. Begin CPR if needed.", detail: "Electrical shock can stop the heart." },
          { text: "Look for TWO burn marks — entry and exit points of the electricity.", detail: "Treat both burn sites." },
          { text: "Cool any visible burns with cool running water for 20 minutes.", detail: "Cover loosely with a clean dressing." },
          { text: "Do not move the person unnecessarily — they may have other injuries from falling.", detail: "Keep them still and comfortable until paramedics arrive." },
          { text: "Monitor continuously for changes in consciousness or breathing.", detail: "Be prepared to perform CPR at any time." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 3. CHOKING
  // ──────────────────────────────────────────────
  choking: {
    id: "choking",
    title: "Choking",
    icon: "😰",
    category: "emergency",
    keywords: ["choking", "choke", "can't breathe", "blocked airway", "food stuck", "swallowed", "airway obstruction", "gagging"],
    followUpQuestions: [
      {
        id: "age",
        question: "How old is the person choking?",
        options: ["Adult (12+ years)", "Child (1–12 years)", "Infant (under 1 year)"]
      },
      {
        id: "severity",
        question: "Can the person cough or speak?",
        options: ["Yes, coughing/speaking (mild)", "No, cannot cough or speak (severe)", "Person is unconscious"]
      }
    ],
    treatments: {
      default: {
        title: "Choking First Aid — Adult",
        warning: "If the person cannot cough, speak, or breathe, act immediately! Call emergency services!",
        steps: [
          { text: "Ask 'Are you choking?' — if they can cough forcefully, encourage them to keep coughing.", detail: "A strong cough is the body's best way to clear a blockage." },
          { text: "If they cannot cough, speak, or breathe, call emergency services.", detail: "Have someone else call while you help." },
          { text: "Stand behind the person and slightly to one side.", detail: "Support their chest with one hand and lean them forward." },
          { text: "Give up to 5 sharp back blows between the shoulder blades.", detail: "Use the heel of your hand. Check after each blow if the blockage is cleared." },
          { text: "If back blows don't work, perform abdominal thrusts (Heimlich maneuver).", detail: "Stand behind the person, place your fist above their navel, grab with other hand, and thrust inward and upward." },
          { text: "Repeat: 5 back blows, then 5 abdominal thrusts.", detail: "Continue alternating until the object is expelled or the person becomes unconscious." },
          { text: "If the person becomes unconscious, lower them to the ground carefully.", detail: "Begin CPR immediately — chest compressions can help dislodge the object." },
          { text: "After the object is cleared, seek medical evaluation.", detail: "Abdominal thrusts can cause internal injury. Also check for remaining pieces." }
        ]
      },
      infant: {
        title: "Choking First Aid — Infant (Under 1 Year)",
        warning: "DO NOT use abdominal thrusts on an infant! Use back blows and chest thrusts instead.",
        steps: [
          { text: "Lay the infant face-down along your forearm, supporting their head.", detail: "Keep the head lower than the body. Rest your arm on your thigh." },
          { text: "Give up to 5 firm back blows between the shoulder blades.", detail: "Use the heel of one hand. Check the mouth after each blow." },
          { text: "If back blows don't work, turn the infant face-up on your forearm.", detail: "Support the head and keep it lower than the body." },
          { text: "Give up to 5 chest thrusts using 2 fingers on the center of the chest.", detail: "Press down about 1.5 inches (4 cm). Check the mouth between thrusts." },
          { text: "Alternate 5 back blows and 5 chest thrusts until the object is removed.", detail: "If the infant becomes unconscious, begin infant CPR immediately." },
          { text: "Call emergency services if not already done.", detail: "Even if the object is removed, the infant should be checked by a doctor." },
          { text: "Do NOT do a blind finger sweep in an infant's mouth.", detail: "Only remove objects you can clearly see, to avoid pushing them deeper." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 4. FRACTURES / BROKEN BONES
  // ──────────────────────────────────────────────
  fractures: {
    id: "fractures",
    title: "Fractures / Broken Bones",
    icon: "🦴",
    category: "injury",
    keywords: ["fracture", "broken bone", "break", "bone", "cracked", "snapped", "dislocation", "sprain", "swelling"],
    followUpQuestions: [
      {
        id: "location",
        question: "Where is the suspected fracture?",
        options: ["Arm/Wrist/Hand", "Leg/Ankle/Foot", "Rib/Chest", "Hip/Pelvis", "Spine/Back/Neck", "Collarbone/Shoulder"]
      },
      {
        id: "type",
        question: "What can you see?",
        options: ["Swelling and pain but skin intact (closed)", "Bone visible through skin (open/compound)", "Limb looks deformed/bent wrong way"]
      },
      {
        id: "cause",
        question: "What caused the injury?",
        options: ["Fall", "Vehicle accident", "Sports injury", "Direct blow/impact", "Twist/sudden movement"]
      }
    ],
    treatments: {
      default: {
        title: "Fracture First Aid",
        warning: "Do NOT try to straighten or push a bone back in. For suspected spine/neck injuries, do NOT move the person!",
        steps: [
          { text: "Call emergency services, especially for open fractures or spine/hip injuries.", detail: "Keep the person still and calm while waiting." },
          { text: "Do NOT move the injured area. Immobilize it in the position found.", detail: "Any movement can worsen the break and cause more pain." },
          { text: "If there is an open wound with bone visible, cover it with a clean dressing.", detail: "Do NOT push the bone back in. Apply gentle pressure around (not on) the wound if bleeding." },
          { text: "Immobilize the fracture using a splint if you have materials.", detail: "Use rigid items (boards, rolled newspaper, sturdy sticks) padded with cloth. Splint should extend beyond joints above and below the break." },
          { text: "Apply ice wrapped in cloth to reduce swelling (20 minutes on, 20 minutes off).", detail: "Never apply ice directly to skin." },
          { text: "Elevate the injured area if possible without causing more pain.", detail: "Use pillows or folded blankets for support." },
          { text: "Monitor for signs of shock: pale skin, rapid breathing, dizziness.", detail: "Keep the person warm and lying down." },
          { text: "Do NOT give food or drink — surgery may be needed.", detail: "Offer reassurance and keep them comfortable until help arrives." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 5. HEART ATTACK
  // ──────────────────────────────────────────────
  heartAttack: {
    id: "heartAttack",
    title: "Heart Attack",
    icon: "❤️‍🩹",
    category: "emergency",
    keywords: ["heart attack", "chest pain", "heart", "cardiac", "heart failure", "angina", "crushing chest", "arm pain"],
    followUpQuestions: [
      {
        id: "symptoms",
        question: "What symptoms are present?",
        options: ["Chest pain/pressure", "Pain spreading to arm/jaw/back", "Shortness of breath", "Nausea/sweating", "Dizziness/fainting"]
      },
      {
        id: "consciousness",
        question: "Is the person conscious?",
        options: ["Yes, conscious and alert", "Yes, but confused/drowsy", "No, unconscious"]
      }
    ],
    treatments: {
      default: {
        title: "Heart Attack First Aid",
        warning: "CALL EMERGENCY SERVICES IMMEDIATELY! Every minute counts during a heart attack.",
        steps: [
          { text: "Call emergency services (ambulance) IMMEDIATELY.", detail: "Tell them you suspect a heart attack. Don't delay!" },
          { text: "Have the person sit down in a comfortable position — often semi-upright is best.", detail: "A 'W' position (knees bent, back supported) is ideal. This eases the workload on the heart." },
          { text: "If available, give them one regular aspirin (300mg) to chew slowly.", detail: "Aspirin helps thin the blood. Do NOT give if allergic to aspirin." },
          { text: "Loosen any tight clothing around their neck and chest.", detail: "Remove ties, unbutton shirts, loosen belts." },
          { text: "Keep the person calm and reassured. Do not let them exert themselves.", detail: "Anxiety increases heart workload. Speak calmly and stay with them." },
          { text: "If they have prescribed nitroglycerin, help them take it as directed.", detail: "Do NOT give someone else's medication." },
          { text: "If the person becomes unconscious and stops breathing, begin CPR immediately.", detail: "Push hard and fast in the center of the chest — 100–120 compressions per minute." },
          { text: "If an AED (defibrillator) is available, use it as soon as possible.", detail: "Follow the device's voice instructions. It will tell you when to deliver a shock." },
          { text: "Continue CPR/AED until emergency services arrive.", detail: "Do not stop compressions unless the person starts breathing normally." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 6. STROKE
  // ──────────────────────────────────────────────
  stroke: {
    id: "stroke",
    title: "Stroke",
    icon: "🧠",
    category: "emergency",
    keywords: ["stroke", "face drooping", "speech difficulty", "arm weakness", "paralysis", "brain", "slurred speech"],
    followUpQuestions: [
      {
        id: "fast",
        question: "Use FAST test — which signs are present?",
        options: ["Face drooping on one side", "Arm weakness (can't raise both arms)", "Speech is slurred or strange", "Multiple signs present"]
      },
      {
        id: "time",
        question: "When did symptoms start?",
        options: ["Less than 1 hour ago", "1–3 hours ago", "More than 3 hours ago", "Unknown"]
      }
    ],
    treatments: {
      default: {
        title: "Stroke First Aid (Remember FAST)",
        warning: "CALL EMERGENCY SERVICES IMMEDIATELY! Treatment within the first hour dramatically improves outcomes.",
        steps: [
          { text: "Call emergency services IMMEDIATELY and tell them you suspect a stroke.", detail: "Note the time when symptoms first appeared — this is crucial for treatment decisions." },
          { text: "Use the FAST test: Face (smile—does one side droop?), Arms (raise both—does one drift?), Speech (repeat a phrase—is it slurred?), Time (call for help).", detail: "This helps confirm stroke and communicates clearly to paramedics." },
          { text: "Help the person lie down with their head and shoulders slightly raised.", detail: "Tilt their head to the side slightly in case of vomiting." },
          { text: "Do NOT give them anything to eat or drink.", detail: "Stroke can affect swallowing, creating a choking risk." },
          { text: "Loosen any tight clothing.", detail: "Remove glasses, loosen collars and belts." },
          { text: "If the person is conscious, keep them calm and reassured.", detail: "They may be confused or frightened. Speak clearly and simply." },
          { text: "If they become unconscious but are breathing, place them in the recovery position.", detail: "Lie them on their side with their top leg bent for stability." },
          { text: "If they stop breathing, begin CPR immediately.", detail: "Continue until emergency services arrive." },
          { text: "Do NOT give any medication (including aspirin).", detail: "Some strokes are caused by bleeding, and blood thinners can make them worse." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 7. ALLERGIC REACTION / ANAPHYLAXIS
  // ──────────────────────────────────────────────
  allergicReaction: {
    id: "allergicReaction",
    title: "Allergic Reaction / Anaphylaxis",
    icon: "⚠️",
    category: "emergency",
    keywords: ["allergy", "allergic", "anaphylaxis", "swelling", "hives", "rash", "difficulty breathing", "epipen", "bee sting", "food allergy", "nut allergy"],
    followUpQuestions: [
      {
        id: "severity",
        question: "How severe is the reaction?",
        options: ["Mild (rash, itching, minor swelling)", "Moderate (widespread hives, facial swelling)", "Severe (difficulty breathing, throat swelling, dizziness)"]
      },
      {
        id: "cause",
        question: "What caused the reaction (if known)?",
        options: ["Food (nuts, shellfish, etc.)", "Insect sting/bite", "Medication", "Latex/chemical", "Unknown"]
      },
      {
        id: "epipen",
        question: "Does the person have an epinephrine auto-injector (EpiPen)?",
        options: ["Yes", "No", "Don't know"]
      }
    ],
    treatments: {
      default: {
        title: "Allergic Reaction / Anaphylaxis First Aid",
        warning: "Anaphylaxis is life-threatening! If there is any difficulty breathing or throat swelling, use an EpiPen and call emergency services IMMEDIATELY!",
        steps: [
          { text: "For severe reactions: Call emergency services IMMEDIATELY.", detail: "Tell them it's anaphylaxis. Time is critical." },
          { text: "If the person has an EpiPen, help them use it immediately.", detail: "Inject into outer thigh (through clothing if needed). Hold for 10 seconds." },
          { text: "Remove the trigger if possible (stinger, food from mouth).", detail: "For bee stings, scrape the stinger out with a flat edge — don't squeeze it." },
          { text: "Help the person lie down with legs elevated.", detail: "If they're having trouble breathing, let them sit upright instead." },
          { text: "If breathing difficulty worsens after EpiPen, a second dose can be given after 5–15 minutes.", detail: "Only if a second auto-injector is available." },
          { text: "For mild reactions: Give antihistamine if available (e.g., diphenhydramine/Benadryl).", detail: "Follow dosage instructions. This helps with itching and mild swelling." },
          { text: "Apply a cool compress to itchy or swollen areas.", detail: "This can help reduce discomfort." },
          { text: "Monitor continuously — mild reactions can escalate quickly.", detail: "Watch for worsening breathing, spreading rash, or dropping consciousness." },
          { text: "Stay with the person until emergency help arrives.", detail: "Be prepared to perform CPR if they stop breathing." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 8. POISONING
  // ──────────────────────────────────────────────
  poisoning: {
    id: "poisoning",
    title: "Poisoning",
    icon: "☠️",
    category: "emergency",
    keywords: ["poison", "poisoning", "ingested", "swallowed", "toxic", "overdose", "chemical", "medication overdose", "food poisoning", "vomiting"],
    followUpQuestions: [
      {
        id: "type",
        question: "What type of poisoning is suspected?",
        options: ["Swallowed substance (food, chemical, medication)", "Inhaled (gas, fumes, smoke)", "Skin contact (chemical on skin)", "Injected/stung"]
      },
      {
        id: "substance",
        question: "Do you know what substance was involved?",
        options: ["Household cleaner/chemical", "Medication/drugs", "Food (food poisoning)", "Plant/mushroom", "Unknown"]
      },
      {
        id: "consciousness",
        question: "Is the person conscious?",
        options: ["Yes, conscious and alert", "Yes, but drowsy/confused", "No, unconscious"]
      }
    ],
    treatments: {
      default: {
        title: "Poisoning First Aid",
        warning: "CALL POISON CONTROL or EMERGENCY SERVICES immediately! Do NOT induce vomiting unless specifically told to by a medical professional.",
        steps: [
          { text: "Call Poison Control or emergency services immediately.", detail: "Try to identify the poison — keep the container, plant, or substance for identification." },
          { text: "Do NOT make the person vomit unless told to by medical professionals.", detail: "Some substances cause more damage coming back up (acids, petroleum products)." },
          { text: "If the poison was swallowed and the person is conscious and alert, you may give small sips of water.", detail: "Do NOT give water if the person is drowsy, unconscious, or having seizures." },
          { text: "If poison is on the skin, remove contaminated clothing and rinse skin with water for 20 minutes.", detail: "Wear gloves to protect yourself." },
          { text: "If poison was inhaled, move the person to fresh air immediately.", detail: "Open windows and doors. Do not enter a gas-filled room without protection." },
          { text: "If the person is unconscious but breathing, place them in the recovery position.", detail: "Turn them on their side with top leg bent. This prevents choking on vomit." },
          { text: "If the person stops breathing, begin CPR.", detail: "If poisoning is from a chemical, use a barrier or bag-valve mask to protect yourself." },
          { text: "Do NOT give activated charcoal unless directed by medical professionals.", detail: "It's not effective for all poisons and can be harmful." },
          { text: "Note the time of poisoning and amount ingested if possible.", detail: "This information is critical for medical treatment." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 9. DROWNING
  // ──────────────────────────────────────────────
  drowning: {
    id: "drowning",
    title: "Drowning",
    icon: "🌊",
    category: "emergency",
    keywords: ["drowning", "water", "submersion", "swimming", "pool", "near drowning", "underwater", "can't swim"],
    followUpQuestions: [
      {
        id: "status",
        question: "What is the person's current status?",
        options: ["Out of water and breathing", "Out of water but not breathing", "Still in water", "Breathing but coughing/choking"]
      }
    ],
    treatments: {
      default: {
        title: "Drowning First Aid",
        warning: "CALL EMERGENCY SERVICES! Do NOT enter the water unless you are trained. Use a rope, flotation device, or pole to reach them.",
        steps: [
          { text: "Call emergency services immediately.", detail: "Shout for help. Call for a lifeguard if at a pool or beach." },
          { text: "If the person is in water, try to reach them WITHOUT entering the water yourself.", detail: "Throw a rope, life ring, or flotation device. Extend a pole or towel." },
          { text: "Only enter water as a last resort and only if you are a confident swimmer.", detail: "Approach from behind to prevent the person from pushing you under. Use a flotation device." },
          { text: "Once out of water, check if the person is breathing.", detail: "Look for chest movement, listen for breath, feel for air on your cheek." },
          { text: "If not breathing, begin CPR immediately — start with 5 rescue breaths.", detail: "For drowning, rescue breaths are especially important as the issue is lack of oxygen." },
          { text: "Continue CPR: 30 chest compressions then 2 rescue breaths.", detail: "Push hard and fast in the center of the chest. Continue until they breathe or help arrives." },
          { text: "If the person is breathing, place them in the recovery position.", detail: "This allows water to drain from the mouth and prevents choking." },
          { text: "Remove wet clothing and keep the person warm.", detail: "Cover with blankets or dry clothing. Hypothermia is a risk." },
          { text: "Even if the person seems fine, they MUST see a doctor.", detail: "'Secondary drowning' can cause problems hours later from water in the lungs." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 10. SEIZURES / EPILEPSY
  // ──────────────────────────────────────────────
  seizures: {
    id: "seizures",
    title: "Seizures / Epilepsy",
    icon: "⚡",
    category: "emergency",
    keywords: ["seizure", "epilepsy", "convulsion", "fit", "shaking", "unconscious shaking", "tremors", "jerking"],
    followUpQuestions: [
      {
        id: "history",
        question: "Does the person have a known seizure condition?",
        options: ["Yes, known epilepsy", "No / First-time seizure", "Don't know"]
      },
      {
        id: "duration",
        question: "How long has the seizure lasted?",
        options: ["Less than 2 minutes", "2–5 minutes", "More than 5 minutes", "It has stopped"]
      }
    ],
    treatments: {
      default: {
        title: "Seizure First Aid",
        warning: "Call emergency services if: the seizure lasts more than 5 minutes, it's a first seizure, or the person is injured/in water.",
        steps: [
          { text: "Stay calm and note the time the seizure started.", detail: "Timing is important — a seizure over 5 minutes is a medical emergency." },
          { text: "Clear the area of dangerous objects that could cause injury.", detail: "Move furniture, sharp objects, and hard items away from the person." },
          { text: "Do NOT restrain the person or try to hold them down.", detail: "Let the seizure run its course. Restraining can cause injuries." },
          { text: "Do NOT put anything in their mouth.", detail: "People cannot swallow their tongue. Objects in the mouth can break teeth or cause choking." },
          { text: "Place something soft under their head if possible.", detail: "A folded jacket or towel protects the head from the ground." },
          { text: "Once the seizure stops, gently roll them onto their side (recovery position).", detail: "This keeps the airway clear and allows saliva/fluids to drain." },
          { text: "Stay with the person until they are fully conscious and aware.", detail: "They may be confused or drowsy. Speak calmly and reassure them." },
          { text: "Do NOT give food, water, or medication until they are fully alert.", detail: "There is a choking risk while the person is still recovering." },
          { text: "Call emergency services if: seizure lasts 5+ minutes, another seizure follows quickly, or the person doesn't regain consciousness.", detail: "Also call if this is their first seizure or if they are injured." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 11. SNAKE BITE
  // ──────────────────────────────────────────────
  snakeBite: {
    id: "snakeBite",
    title: "Snake Bite",
    icon: "🐍",
    category: "injury",
    keywords: ["snake", "snake bite", "bite", "venom", "venomous", "cobra", "viper", "reptile bite"],
    followUpQuestions: [
      {
        id: "type",
        question: "Do you know if the snake was venomous?",
        options: ["Yes, venomous (or suspected)", "Non-venomous", "Don't know / Didn't see the snake"]
      },
      {
        id: "symptoms",
        question: "What symptoms are present?",
        options: ["Pain and swelling at bite", "Numbness or tingling", "Difficulty breathing", "Nausea/vomiting", "No symptoms yet"]
      }
    ],
    treatments: {
      default: {
        title: "Snake Bite First Aid",
        warning: "SEEK MEDICAL HELP IMMEDIATELY for any snake bite! Treat all bites as potentially venomous.",
        steps: [
          { text: "Move away from the snake — do NOT try to catch or kill it.", detail: "Take a photo from a safe distance if possible for identification." },
          { text: "Call emergency services immediately.", detail: "Anti-venom treatment may be needed, and it's time-sensitive." },
          { text: "Keep the person calm and still. Minimize movement.", detail: "Movement increases venom spread through the body." },
          { text: "Remove jewelry and tight clothing near the bite area.", detail: "Swelling will occur, and these items can cut off circulation." },
          { text: "Immobilize the bitten limb and keep it at or below heart level.", detail: "Use a splint or sling if available." },
          { text: "Do NOT cut the wound, suck out venom, or apply a tourniquet.", detail: "These old methods are harmful and don't help." },
          { text: "Do NOT apply ice or cold packs to the bite.", detail: "Cold can worsen tissue damage." },
          { text: "Do NOT give the person alcohol or medication.", detail: "Alcohol speeds up venom absorption." },
          { text: "Cover the bite loosely with a clean, dry bandage.", detail: "Mark the edge of swelling with a pen and note the time to track progression." },
          { text: "Monitor breathing and be prepared to perform CPR.", detail: "Some venoms can cause respiratory failure." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 12. HEAT STROKE / HEAT EXHAUSTION
  // ──────────────────────────────────────────────
  heatStroke: {
    id: "heatStroke",
    title: "Heat Stroke / Heat Exhaustion",
    icon: "🌡️",
    category: "emergency",
    keywords: ["heat stroke", "heatstroke", "heat exhaustion", "overheating", "sun stroke", "dehydration", "hot", "fainting in heat"],
    followUpQuestions: [
      {
        id: "severity",
        question: "What symptoms are present?",
        options: ["Heavy sweating, weakness, nausea (heat exhaustion)", "Hot dry skin, confusion, no sweating (heat stroke)", "Fainting or loss of consciousness"]
      }
    ],
    treatments: {
      default: {
        title: "Heat Stroke / Heat Exhaustion First Aid",
        warning: "Heat stroke is a LIFE-THREATENING emergency! If the person has hot, dry skin and confusion, call emergency services NOW!",
        steps: [
          { text: "Move the person to a cool, shaded area or air-conditioned space.", detail: "Get out of direct sunlight immediately." },
          { text: "Call emergency services if you suspect heat stroke (hot skin, no sweating, confusion).", detail: "Heat stroke can cause organ damage and death." },
          { text: "Remove excess clothing to help cool the body.", detail: "Loosen or remove unnecessary layers." },
          { text: "Cool the person rapidly with any means available.", detail: "Fan them, apply cool wet cloths to skin, or spray with cool water." },
          { text: "Apply ice packs to the neck, armpits, and groin area.", detail: "These areas have blood vessels close to the surface for fast cooling." },
          { text: "If conscious and able to swallow, give cool water in small sips.", detail: "Add a pinch of salt if available, or use a sports drink." },
          { text: "Do NOT give ice-cold water to drink — it can cause stomach cramps.", detail: "Cool or room temperature water is better." },
          { text: "If the person vomits, turn them on their side to prevent choking.", detail: "Continue cooling efforts." },
          { text: "Continue cooling and monitoring until emergency help arrives or temperature drops below 38°C (100.4°F).", detail: "Check temperature every few minutes if a thermometer is available." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 13. HYPOTHERMIA / COLD EXPOSURE
  // ──────────────────────────────────────────────
  hypothermia: {
    id: "hypothermia",
    title: "Hypothermia / Cold Exposure",
    icon: "🥶",
    category: "emergency",
    keywords: ["hypothermia", "cold", "freezing", "frostbite", "shivering", "cold exposure", "frozen"],
    followUpQuestions: [
      {
        id: "severity",
        question: "What symptoms are present?",
        options: ["Shivering, cold skin, alert (mild)", "Confusion, drowsiness, slurred speech (moderate)", "No shivering, very cold, barely conscious (severe)"]
      },
      {
        id: "frostbite",
        question: "Are there signs of frostbite (white/gray patches, numbness)?",
        options: ["Yes", "No", "Not sure"]
      }
    ],
    treatments: {
      default: {
        title: "Hypothermia First Aid",
        warning: "Severe hypothermia is life-threatening! Call emergency services for moderate or severe cases.",
        steps: [
          { text: "Move the person to a warm, dry, sheltered area.", detail: "Protect from wind and further heat loss." },
          { text: "Call emergency services for moderate or severe cases.", detail: "Signs: confusion, drowsiness, loss of shivering." },
          { text: "Remove any wet clothing gently and replace with dry layers.", detail: "Handle the person gently — rough movement can cause cardiac arrest in severe hypothermia." },
          { text: "Warm the person gradually — focus on the body core (chest, neck, head, groin).", detail: "Use warm (not hot) blankets, skin-to-skin contact, or warm water bottles." },
          { text: "If conscious and able to swallow, give warm (not hot) sweet drinks.", detail: "Avoid caffeine and alcohol — they worsen heat loss." },
          { text: "Do NOT use direct heat (hot water, heating pads, fire).", detail: "Rapid warming can cause dangerous heart rhythms." },
          { text: "Do NOT rub frostbitten areas or apply snow/ice to them.", detail: "This causes further tissue damage." },
          { text: "If the person is unconscious, check breathing and begin CPR if needed.", detail: "People with hypothermia can sometimes be revived even after long periods." },
          { text: "Keep monitoring and warming until medical help arrives.", detail: "Recovery from hypothermia takes time. Don't give up." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 14. HEAD INJURY / CONCUSSION
  // ──────────────────────────────────────────────
  headInjury: {
    id: "headInjury",
    title: "Head Injury / Concussion",
    icon: "🤕",
    category: "injury",
    keywords: ["head injury", "concussion", "head trauma", "bump on head", "skull", "brain injury", "knocked out", "hit head"],
    followUpQuestions: [
      {
        id: "consciousness",
        question: "Is the person conscious?",
        options: ["Yes, fully conscious", "Was unconscious but now awake", "Currently unconscious"]
      },
      {
        id: "symptoms",
        question: "What symptoms are present?",
        options: ["Headache only", "Dizziness/confusion", "Vomiting", "Clear fluid from nose/ears", "Seizures"]
      }
    ],
    treatments: {
      default: {
        title: "Head Injury / Concussion First Aid",
        warning: "Call emergency services for: loss of consciousness, repeated vomiting, seizures, clear fluid from ears/nose, or worsening confusion.",
        steps: [
          { text: "Keep the person still. Do NOT move them if you suspect a neck/spine injury.", detail: "A head injury can also involve the neck and spine." },
          { text: "Call emergency services if there was loss of consciousness or if symptoms are severe.", detail: "Better to be cautious with head injuries." },
          { text: "If conscious, help them sit in a comfortable position with head and shoulders slightly raised.", detail: "This can help reduce pressure in the head." },
          { text: "Apply a cold compress to any bump or swelling for 20 minutes.", detail: "Wrap ice in a cloth. This reduces swelling." },
          { text: "If there is a scalp wound, apply gentle pressure with a clean cloth to control bleeding.", detail: "Scalp wounds can bleed heavily even when minor." },
          { text: "Monitor the person closely for at least 24 hours for worsening symptoms.", detail: "Watch for: increasing confusion, repeated vomiting, worsening headache, seizures, unequal pupils." },
          { text: "Do NOT allow the person to take aspirin or blood thinners.", detail: "These can worsen bleeding inside the skull." },
          { text: "If the person becomes drowsy, wake them every 1–2 hours to check awareness.", detail: "Ask them their name, where they are, and what happened." },
          { text: "If the person is unconscious and breathing, place in recovery position.", detail: "Support the head and neck. If not breathing, begin CPR." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 15. ELECTRIC SHOCK
  // ──────────────────────────────────────────────
  electricShock: {
    id: "electricShock",
    title: "Electric Shock",
    icon: "⚡",
    category: "emergency",
    keywords: ["electric shock", "electrocution", "electricity", "electrical", "shock", "power", "live wire"],
    followUpQuestions: [
      {
        id: "source",
        question: "What was the source of electricity?",
        options: ["Household appliance/outlet", "Industrial/high voltage", "Lightning strike", "Downed power line"]
      },
      {
        id: "status",
        question: "Is the person still in contact with the electrical source?",
        options: ["Yes, still touching it", "No, separated from it"]
      }
    ],
    treatments: {
      default: {
        title: "Electric Shock First Aid",
        warning: "DANGER! Do NOT touch someone still in contact with electricity! Turn off the power source first!",
        steps: [
          { text: "Do NOT touch the person if they are still in contact with the electrical source!", detail: "You will also be electrocuted." },
          { text: "Turn off the power at the mains/circuit breaker if possible.", detail: "If the source is a cord, unplug it (if safe to do so)." },
          { text: "If you cannot turn off the power, use a dry, non-conducting object to separate the person from the source.", detail: "Use dry wood (broom handle), rubber, rope, or thick dry cloth. Stand on dry ground." },
          { text: "For downed power lines, stay at least 10 meters (33 feet) away.", detail: "Call the power company and emergency services. Do NOT approach." },
          { text: "Once safe to touch the person, call emergency services.", detail: "All electric shock victims should be evaluated medically." },
          { text: "Check for breathing and pulse. Begin CPR if needed.", detail: "Electricity can stop the heart. CPR can be lifesaving." },
          { text: "Look for and treat burns at entry and exit points.", detail: "Cool burns with running water for 20 minutes." },
          { text: "Do not move the person unless they're in immediate danger.", detail: "Electric shock can cause falls and spinal injuries." },
          { text: "Keep the person warm and monitor until help arrives.", detail: "Watch for delayed symptoms: irregular heartbeat, muscle pain, confusion." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 16. SPRAINS AND STRAINS
  // ──────────────────────────────────────────────
  sprains: {
    id: "sprains",
    title: "Sprains and Strains",
    icon: "🦵",
    category: "injury",
    keywords: ["sprain", "strain", "twisted", "ankle", "wrist", "knee", "pulled muscle", "ligament", "swollen joint", "twisted ankle"],
    followUpQuestions: [
      {
        id: "location",
        question: "Where is the sprain/strain?",
        options: ["Ankle", "Wrist", "Knee", "Shoulder", "Back/Neck", "Other"]
      },
      {
        id: "severity",
        question: "How severe is it?",
        options: ["Mild (slight pain, can still move)", "Moderate (swelling, painful to move)", "Severe (unable to bear weight, significant swelling)"]
      }
    ],
    treatments: {
      default: {
        title: "Sprain/Strain First Aid — R.I.C.E. Method",
        warning: "Seek medical attention if you cannot bear weight, the joint looks deformed, or pain is severe.",
        steps: [
          { text: "REST — Stop using the injured area immediately.", detail: "Do not try to 'walk it off.' Rest prevents further injury." },
          { text: "ICE — Apply ice wrapped in a cloth to the area for 20 minutes every 2–3 hours.", detail: "Never apply ice directly to skin. Use a bag of frozen peas as an alternative." },
          { text: "COMPRESSION — Wrap the area with an elastic bandage.", detail: "Wrap firmly but not too tightly. If you feel numbness, tingling, or increased pain, loosen it." },
          { text: "ELEVATION — Raise the injured area above heart level when possible.", detail: "Use pillows or cushions. This helps reduce swelling." },
          { text: "Take over-the-counter pain relief if needed (ibuprofen recommended).", detail: "Ibuprofen also helps reduce inflammation. Follow package directions." },
          { text: "Avoid HARM for the first 72 hours: Heat, Alcohol, Running, Massage.", detail: "These can increase swelling and bleeding in the tissue." },
          { text: "After 48–72 hours, gentle movement can begin if pain allows.", detail: "Slowly start moving the joint through its range of motion." },
          { text: "Seek medical attention if pain doesn't improve in a few days.", detail: "An X-ray may be needed to rule out a fracture." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 17. INSECT BITES AND STINGS
  // ──────────────────────────────────────────────
  insectBites: {
    id: "insectBites",
    title: "Insect Bites and Stings",
    icon: "🐝",
    category: "injury",
    keywords: ["insect bite", "bee sting", "wasp", "mosquito", "spider bite", "tick", "ant bite", "sting", "bite", "bug bite"],
    followUpQuestions: [
      {
        id: "type",
        question: "What type of insect was it?",
        options: ["Bee/Wasp", "Spider", "Tick", "Mosquito/Ant", "Scorpion", "Unknown"]
      },
      {
        id: "reaction",
        question: "What is the reaction?",
        options: ["Local pain/swelling only", "Large area of swelling", "Difficulty breathing / Widespread rash", "Fever/flu-like symptoms"]
      }
    ],
    treatments: {
      default: {
        title: "Insect Bite/Sting First Aid",
        warning: "If there are signs of severe allergic reaction (difficulty breathing, face swelling, dizziness), use EpiPen if available and call emergency services!",
        steps: [
          { text: "Move away from the area to avoid more stings/bites.", detail: "Bees release chemicals that attract more bees when they sting." },
          { text: "For bee stings: Remove the stinger by scraping with a flat edge (credit card).", detail: "Do NOT use tweezers — squeezing can inject more venom." },
          { text: "For tick bites: Remove the tick with fine-tipped tweezers, grasping as close to the skin as possible.", detail: "Pull steadily upward. Don't twist or squeeze the body." },
          { text: "Wash the bite/sting area with soap and water.", detail: "This helps prevent infection." },
          { text: "Apply a cold compress or ice pack wrapped in cloth for 10–15 minutes.", detail: "This reduces swelling and pain." },
          { text: "Apply anti-itch cream (hydrocortisone) or take an antihistamine for itching.", detail: "Calamine lotion also works well for itching." },
          { text: "Keep the area clean and avoid scratching.", detail: "Scratching can break the skin and cause infection." },
          { text: "Watch for signs of infection: increasing redness, warmth, pus, red streaks.", detail: "See a doctor if infection signs develop." },
          { text: "For spider bites or scorpion stings, seek medical attention.", detail: "Some spiders and scorpions are venomous. Try to identify the insect if possible." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 18. EYE INJURY
  // ──────────────────────────────────────────────
  eyeInjury: {
    id: "eyeInjury",
    title: "Eye Injury",
    icon: "👁️",
    category: "injury",
    keywords: ["eye injury", "eye", "something in eye", "chemical in eye", "foreign object eye", "eye pain", "vision", "blurred vision"],
    followUpQuestions: [
      {
        id: "type",
        question: "What type of eye injury?",
        options: ["Foreign object (dust, metal, glass)", "Chemical splash", "Blow/impact to eye", "Cut/scratch on eye", "Flash burn (welding, UV)"]
      }
    ],
    treatments: {
      default: {
        title: "Eye Injury First Aid",
        warning: "For chemical burns in the eye, flush immediately for 20+ minutes! For embedded objects, do NOT remove them!",
        steps: [
          { text: "Do NOT rub the eye — this can cause more damage.", detail: "Keep hands away from the eye." },
          { text: "For small loose particles: Blink several times to try to flush it out with tears.", detail: "Pull the upper eyelid over the lower lid to help dislodge particles." },
          { text: "If blinking doesn't work, rinse with clean water or saline solution.", detail: "Use an eyecup or tilt head with injured eye down under gentle running water." },
          { text: "For chemical splashes: Flush the eye with clean water for at least 20 minutes.", detail: "Hold the eyelid open. Direct water from inner corner outward to avoid contaminating the other eye." },
          { text: "For embedded objects (metal, glass): Do NOT try to remove them.", detail: "Cover the eye with a paper cup or similar to protect it. Cover both eyes to prevent movement." },
          { text: "For a blow to the eye: Apply a cold compress gently without pressing.", detail: "Watch for vision changes, bleeding, or increasing pain." },
          { text: "Do NOT apply pressure to an injured eye.", detail: "Even gentle pressure can worsen certain injuries." },
          { text: "Seek medical attention for all eye injuries except minor dust particles.", detail: "Even small scratches on the cornea need professional evaluation." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 19. FAINTING
  // ──────────────────────────────────────────────
  fainting: {
    id: "fainting",
    title: "Fainting",
    icon: "😵",
    category: "emergency",
    keywords: ["fainting", "fainted", "passed out", "unconscious", "dizzy", "lightheaded", "blackout", "collapse"],
    followUpQuestions: [
      {
        id: "status",
        question: "What is the person's current status?",
        options: ["About to faint (feeling dizzy)", "Has fainted and is on the ground", "Has regained consciousness"]
      },
      {
        id: "duration",
        question: "How long were/have they been unconscious?",
        options: ["Less than 1 minute", "1–5 minutes", "More than 5 minutes", "Still unconscious"]
      }
    ],
    treatments: {
      default: {
        title: "Fainting First Aid",
        warning: "If the person doesn't regain consciousness within 1–2 minutes, call emergency services.",
        steps: [
          { text: "If the person feels faint, help them lie down or sit with head between knees.", detail: "This increases blood flow to the brain." },
          { text: "If they have fainted, lay them on their back.", detail: "Check for breathing first." },
          { text: "Raise their legs about 12 inches (30 cm) above heart level.", detail: "Use a chair, cushion, or your knees to prop up their legs." },
          { text: "Loosen any tight clothing — belts, collars, ties.", detail: "Ensure they can breathe easily." },
          { text: "Ensure fresh air — open windows, move crowds away.", detail: "Heat and poor ventilation can contribute to fainting." },
          { text: "If they don't regain consciousness within 1–2 minutes, call emergency services.", detail: "Place them in the recovery position if they're breathing." },
          { text: "When they regain consciousness, keep them lying down for 10–15 minutes.", detail: "Sitting up too quickly can cause them to faint again." },
          { text: "Offer water once they are fully alert.", detail: "Dehydration is a common cause of fainting." },
          { text: "Advise them to see a doctor, especially for repeated fainting.", detail: "Fainting can indicate heart conditions or other serious issues." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 20. ASTHMA ATTACK
  // ──────────────────────────────────────────────
  asthmaAttack: {
    id: "asthmaAttack",
    title: "Asthma Attack",
    icon: "🫁",
    category: "emergency",
    keywords: ["asthma", "asthma attack", "wheezing", "breathing difficulty", "inhaler", "bronchospasm", "tight chest", "shortness of breath"],
    followUpQuestions: [
      {
        id: "severity",
        question: "How severe is the attack?",
        options: ["Mild (can talk, slightly breathless)", "Moderate (difficulty speaking in sentences)", "Severe (gasping, lips turning blue, barely speaking)"]
      },
      {
        id: "inhaler",
        question: "Does the person have a reliever inhaler (usually blue)?",
        options: ["Yes", "No"]
      }
    ],
    treatments: {
      default: {
        title: "Asthma Attack First Aid",
        warning: "Call emergency services if: lips/fingers turn blue, the person cannot speak, the inhaler isn't working, or the person is getting worse.",
        steps: [
          { text: "Help the person sit upright in a comfortable position.", detail: "Sitting up opens the airways. Don't let them lie down." },
          { text: "Help them use their reliever inhaler (usually blue) — 1 puff every 30–60 seconds, up to 10 puffs.", detail: "If they have a spacer, use it — it delivers medicine more effectively." },
          { text: "Keep them calm. Encourage slow, steady breathing.", detail: "Panic worsens the attack. Breathe with them to help set a rhythm." },
          { text: "Loosen any tight clothing around their neck and chest.", detail: "Allow maximum chest expansion." },
          { text: "If there is no improvement after 10 puffs, call emergency services.", detail: "Repeat 10 puffs every 10 minutes while waiting for help." },
          { text: "If the person is not responding to their inhaler and turning blue, call emergency services NOW.", detail: "This is a life-threatening emergency." },
          { text: "Stay with the person until they recover or help arrives.", detail: "Monitor their breathing continuously." },
          { text: "After the attack, advise the person to see their doctor.", detail: "Their treatment plan may need adjustment." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 21. CPR (Cardiopulmonary Resuscitation)
  // ──────────────────────────────────────────────
  cpr: {
    id: "cpr",
    title: "CPR / Unresponsive Person",
    icon: "🫀",
    category: "emergency",
    keywords: ["cpr", "not breathing", "heart stopped", "unresponsive", "no pulse", "cardiac arrest", "resuscitation", "unconscious not breathing"],
    followUpQuestions: [
      {
        id: "age",
        question: "What is the approximate age of the person?",
        options: ["Adult (12+ years)", "Child (1–12 years)", "Infant (under 1 year)"]
      },
      {
        id: "breathing",
        question: "Is the person breathing?",
        options: ["Not breathing at all", "Occasional gasps only", "Breathing normally"]
      }
    ],
    treatments: {
      default: {
        title: "CPR — Adult",
        warning: "If the person is not breathing or only gasping, START CPR IMMEDIATELY! Every second without oxygen damages the brain.",
        steps: [
          { text: "Check for danger around you. Ensure the area is safe.", detail: "Don't become a second victim." },
          { text: "Tap the person's shoulders firmly and shout 'Are you okay?'", detail: "Check for any response — eyes opening, speech, or movement." },
          { text: "If no response, call emergency services immediately (or have someone else call).", detail: "Put the phone on speaker so you can start CPR while talking to dispatch." },
          { text: "Check for breathing: Look at the chest, listen, and feel for breath for no more than 10 seconds.", detail: "Occasional gasps are NOT normal breathing." },
          { text: "If not breathing: Begin chest compressions. Place the heel of one hand on the center of the chest.", detail: "Put your other hand on top and interlock your fingers." },
          { text: "Push hard and fast: Compress at least 2 inches (5 cm) deep, at a rate of 100–120 per minute.", detail: "Think of the beat of 'Stayin' Alive' by the Bee Gees for the correct rhythm." },
          { text: "After 30 compressions, give 2 rescue breaths.", detail: "Tilt the head back, lift the chin, pinch the nose, and blow into the mouth for 1 second each. Watch for chest rise." },
          { text: "Continue cycles of 30 compressions and 2 breaths.", detail: "Do not stop unless: the person starts breathing, a trained responder takes over, or you are too exhausted." },
          { text: "If an AED (defibrillator) arrives, use it immediately.", detail: "Turn it on and follow the voice instructions. Resume CPR between shocks." },
          { text: "If you are untrained or uncomfortable with rescue breaths, do hands-only CPR.", detail: "Continuous chest compressions without breaths are still life-saving." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 22. ROAD ACCIDENT
  // ──────────────────────────────────────────────
  roadAccident: {
    id: "roadAccident",
    title: "Road / Vehicle Accident",
    icon: "🚗",
    category: "emergency",
    keywords: ["road accident", "car accident", "vehicle accident", "crash", "collision", "hit by car", "traffic accident", "motorcycle accident"],
    followUpQuestions: [
      {
        id: "severity",
        question: "What is the situation?",
        options: ["Minor injuries, people conscious", "Serious injuries, people trapped", "Someone is unconscious", "Multiple casualties"]
      },
      {
        id: "hazards",
        question: "Are there immediate hazards?",
        options: ["Fuel leak/fire risk", "Traffic danger", "Fallen power lines", "No immediate hazards"]
      }
    ],
    treatments: {
      default: {
        title: "Road Accident First Aid",
        warning: "CALL EMERGENCY SERVICES IMMEDIATELY! Ensure your own safety first — do not rush into traffic or near hazards.",
        steps: [
          { text: "Ensure your own safety first. Park away from the scene and turn on hazard lights.", detail: "Use warning triangles if available. Wear a reflective vest if you have one." },
          { text: "Call emergency services and describe the location, number of casualties, and hazards.", detail: "Be specific about location — use landmarks or GPS coordinates." },
          { text: "Do NOT move injured people unless there is immediate danger (fire, explosion).", detail: "Moving someone with a spinal injury can cause permanent paralysis." },
          { text: "Turn off the ignition of any crashed vehicles if safe to do so.", detail: "This reduces fire risk. Do NOT smoke near the scene." },
          { text: "Check each person: Are they conscious? Breathing? Bleeding?", detail: "Prioritize: 1) Not breathing, 2) Severe bleeding, 3) Unconscious, 4) Other injuries." },
          { text: "For someone not breathing: Begin CPR immediately.", detail: "See CPR instructions if needed." },
          { text: "For severe bleeding: Apply direct pressure with cloth and do not remove it.", detail: "See Bleeding instructions for detailed steps." },
          { text: "For someone unconscious but breathing: Place in recovery position, supporting their head.", detail: "Keep their airway open and monitor breathing." },
          { text: "Keep all injured people warm with blankets or coats.", detail: "Shock and exposure are real risks. Reassure and comfort everyone." },
          { text: "Do NOT give food, water, or medication to seriously injured people.", detail: "They may need surgery. Give comfort and reassurance instead." },
          { text: "Note and share important details with paramedics when they arrive.", detail: "What happened, what injuries you found, what first aid you gave, any changes in condition." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 23. DIABETIC EMERGENCY
  // ──────────────────────────────────────────────
  diabeticEmergency: {
    id: "diabeticEmergency",
    title: "Diabetic Emergency",
    icon: "💉",
    category: "emergency",
    keywords: ["diabetes", "diabetic", "low blood sugar", "high blood sugar", "hypoglycemia", "hyperglycemia", "insulin", "sugar"],
    followUpQuestions: [
      {
        id: "symptoms",
        question: "What symptoms does the person have?",
        options: ["Shaking, sweating, confusion, hungry (low sugar)", "Excessive thirst, frequent urination, fruity breath (high sugar)", "Unconscious/unresponsive"]
      },
      {
        id: "known",
        question: "Is the person known to have diabetes?",
        options: ["Yes", "No", "Don't know"]
      }
    ],
    treatments: {
      default: {
        title: "Diabetic Emergency First Aid",
        warning: "If the person is unconscious, DO NOT try to give food or drink! Call emergency services immediately.",
        steps: [
          { text: "If the person is conscious and you suspect LOW blood sugar (shaking, sweating, confusion):", detail: "Low blood sugar is more immediately dangerous. When in doubt, treat for low sugar." },
          { text: "Give them something sugary quickly: fruit juice, regular soda, glucose tablets, or sugar.", detail: "About 15–20 grams of fast-acting sugar. Avoid diet drinks — they don't contain sugar." },
          { text: "Wait 10–15 minutes and check if they improve.", detail: "If symptoms persist, give another dose of sugar." },
          { text: "Once they feel better, have them eat a snack with protein/complex carbs.", detail: "A sandwich or crackers with cheese help sustain blood sugar levels." },
          { text: "If the person is unconscious or unable to swallow, call emergency services.", detail: "DO NOT put food or liquid in an unconscious person's mouth." },
          { text: "Place an unconscious person in the recovery position.", detail: "Keep their airway clear and monitor breathing." },
          { text: "If the person has a glucagon kit, help them use it (or use it for them if trained).", detail: "Glucagon is an injection that raises blood sugar. Follow the kit instructions." },
          { text: "Stay with the person until they recover or emergency services arrive.", detail: "Monitor their level of consciousness and breathing." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 24. WOUND CARE / CUTS AND SCRAPES
  // ──────────────────────────────────────────────
  wounds: {
    id: "wounds",
    title: "Wounds, Cuts and Scrapes",
    icon: "🩹",
    category: "injury",
    keywords: ["wound", "cut", "scrape", "scratch", "abrasion", "laceration", "graze", "minor injury", "skin tear"],
    followUpQuestions: [
      {
        id: "type",
        question: "What type of wound?",
        options: ["Minor cut/scrape", "Deep cut (may need stitches)", "Puncture wound", "Skin tear/flap"]
      },
      {
        id: "cause",
        question: "What caused the wound?",
        options: ["Sharp object (knife, glass)", "Fall/scrape", "Nail/thorn/needle", "Animal/human bite", "Rust/dirty object"]
      }
    ],
    treatments: {
      default: {
        title: "Wound Care First Aid",
        warning: "Seek medical attention for: deep wounds, wounds that won't stop bleeding, bites, puncture wounds, or wounds from dirty/rusty objects (tetanus risk).",
        steps: [
          { text: "Wash your hands thoroughly before treating the wound.", detail: "Use soap and water or hand sanitizer to prevent infection." },
          { text: "Stop the bleeding: Apply gentle pressure with a clean cloth for a few minutes.", detail: "Most minor cuts stop bleeding on their own within a few minutes." },
          { text: "Clean the wound gently under clean running water for 5 minutes.", detail: "Remove any visible dirt or debris. Use tweezers sterilized with alcohol to remove particles if needed." },
          { text: "Do NOT use hydrogen peroxide, iodine, or alcohol directly on the wound.", detail: "These can damage tissue and slow healing." },
          { text: "Apply a thin layer of antibiotic ointment if available.", detail: "This helps prevent infection and keeps the wound moist for healing." },
          { text: "Cover the wound with a sterile bandage or adhesive strip.", detail: "Change the dressing daily or when it gets wet/dirty." },
          { text: "For deeper cuts that gape open, use butterfly closures or seek medical help for stitches.", detail: "Stitches are most effective within 6–8 hours of injury." },
          { text: "Watch for signs of infection over the next few days.", detail: "Redness, warmth, swelling, pus, red streaks, or fever mean you need medical attention." },
          { text: "Check tetanus vaccination status — get a booster if it's been over 5 years for dirty wounds.", detail: "Especially important for puncture wounds and wounds from rusty objects." }
        ]
      }
    }
  },

  // ──────────────────────────────────────────────
  // 25. BACK / SPINAL INJURY
  // ──────────────────────────────────────────────
  spinalInjury: {
    id: "spinalInjury",
    title: "Back / Spinal Injury",
    icon: "🔙",
    category: "emergency",
    keywords: ["back injury", "spinal injury", "spine", "neck injury", "paralysis", "can't move legs", "back pain after fall", "spinal cord"],
    followUpQuestions: [
      {
        id: "cause",
        question: "What caused the injury?",
        options: ["Fall from height", "Vehicle accident", "Diving accident", "Heavy impact to back/neck", "Sports injury"]
      },
      {
        id: "symptoms",
        question: "What symptoms are present?",
        options: ["Back/neck pain", "Numbness/tingling in limbs", "Can't move arms or legs", "Loss of bladder/bowel control", "Unconscious"]
      }
    ],
    treatments: {
      default: {
        title: "Spinal Injury First Aid",
        warning: "DO NOT MOVE THE PERSON unless there is immediate danger! Improper movement can cause permanent paralysis.",
        steps: [
          { text: "Call emergency services IMMEDIATELY.", detail: "Tell them you suspect a spinal injury. Paramedics have specialized equipment." },
          { text: "DO NOT move the person. Keep them absolutely still.", detail: "Even small movements can worsen a spinal injury." },
          { text: "If you must stabilize the head, hold it gently in the position found.", detail: "Place your hands on either side of the head to prevent any movement." },
          { text: "Do NOT try to straighten the person or roll them.", detail: "Only trained professionals should move someone with a suspected spinal injury." },
          { text: "If the person is wearing a helmet, do NOT remove it.", detail: "Removing a helmet incorrectly can worsen neck injuries." },
          { text: "If the person is not breathing and you must provide CPR:", detail: "Use the jaw-thrust maneuver instead of head-tilt to open the airway." },
          { text: "Keep the person warm with blankets placed over them (not under).", detail: "Do not lift them to place blankets underneath." },
          { text: "Talk to the person (even if unconscious) and keep them calm.", detail: "Tell them not to move and that help is on the way." },
          { text: "Monitor breathing and consciousness until paramedics arrive.", detail: "Be prepared to provide CPR if breathing stops." }
        ]
      }
    }
  }
};

// ──────────────────────────────────────────────────────
// Translation dictionaries for language support
// ──────────────────────────────────────────────────────
const translations = {
  en: {
    appName: "RapidAid",
    tagline: "Instant First Aid Guidance When Every Second Counts",
    searchPlaceholder: "Describe symptoms or type of injury...",
    commonEmergencies: "Common Emergencies",
    callAmbulance: "Call Ambulance",
    shareLocation: "Share My Location",
    voiceInput: "Voice Input",
    stepByStep: "Step-by-Step Instructions",
    warning: "Warning",
    backToHome: "Back to Home",
    followUpTitle: "Help us understand better",
    getInstructions: "Get First Aid Instructions",
    emergencyDisclaimer: "This app provides general first aid guidance only. Always call emergency services for serious injuries. This is NOT a substitute for professional medical care.",
    offlineReady: "Offline mode available",
    onlineStatus: "Online",
    offlineStatus: "Offline",
    languageLabel: "Language",
    speakInstructions: "Read aloud",
    stopSpeaking: "Stop reading",
    step: "Step",
    important: "Important"
  },
  es: {
    appName: "RapidAid",
    tagline: "Guía Instantánea de Primeros Auxilios Cuando Cada Segundo Cuenta",
    searchPlaceholder: "Describa los síntomas o tipo de lesión...",
    commonEmergencies: "Emergencias Comunes",
    callAmbulance: "Llamar Ambulancia",
    shareLocation: "Compartir Mi Ubicación",
    voiceInput: "Entrada de Voz",
    stepByStep: "Instrucciones Paso a Paso",
    warning: "Advertencia",
    backToHome: "Volver al Inicio",
    followUpTitle: "Ayúdanos a entender mejor",
    getInstructions: "Obtener Instrucciones de Primeros Auxilios",
    emergencyDisclaimer: "Esta aplicación proporciona solo guía general de primeros auxilios. Siempre llame a los servicios de emergencia para lesiones graves. Esto NO es un sustituto de la atención médica profesional.",
    offlineReady: "Modo sin conexión disponible",
    onlineStatus: "En línea",
    offlineStatus: "Sin conexión",
    languageLabel: "Idioma",
    speakInstructions: "Leer en voz alta",
    stopSpeaking: "Dejar de leer",
    step: "Paso",
    important: "Importante"
  },
  hi: {
    appName: "RapidAid",
    tagline: "जब हर सेकंड मायने रखता है, तुरंत प्राथमिक चिकित्सा मार्गदर्शन",
    searchPlaceholder: "लक्षण या चोट का प्रकार बताएं...",
    commonEmergencies: "सामान्य आपातकालीन स्थितियाँ",
    callAmbulance: "एम्बुलेंस बुलाएं",
    shareLocation: "मेरा स्थान साझा करें",
    voiceInput: "आवाज़ इनपुट",
    stepByStep: "चरण-दर-चरण निर्देश",
    warning: "चेतावनी",
    backToHome: "होम पर वापस जाएं",
    followUpTitle: "हमें बेहतर समझने में मदद करें",
    getInstructions: "प्राथमिक चिकित्सा निर्देश प्राप्त करें",
    emergencyDisclaimer: "यह ऐप केवल सामान्य प्राथमिक चिकित्सा मार्गदर्शन प्रदान करता है। गंभीर चोटों के लिए हमेशा आपातकालीन सेवाओं को कॉल करें।",
    offlineReady: "ऑफ़लाइन मोड उपलब्ध",
    onlineStatus: "ऑनलाइन",
    offlineStatus: "ऑफ़लाइन",
    languageLabel: "भाषा",
    speakInstructions: "ज़ोर से पढ़ें",
    stopSpeaking: "पढ़ना बंद करें",
    step: "चरण",
    important: "महत्वपूर्ण"
  },
  ta: {
    appName: "RapidAid",
    tagline: "ஒவ்வொரு நொடியும் முக்கியமான போது உடனடி முதலுதவி வழிகாட்டுதல்",
    searchPlaceholder: "அறிகுறிகள் அல்லது காயத்தின் வகையை விவரிக்கவும்...",
    commonEmergencies: "பொதுவான அவசரநிலைகள்",
    callAmbulance: "ஆம்புலன்ஸ் அழைக்கவும்",
    shareLocation: "என் இருப்பிடத்தைப் பகிரவும்",
    voiceInput: "குரல் உள்ளீடு",
    stepByStep: "படிப்படியான வழிமுறைகள்",
    warning: "எச்சரிக்கை",
    backToHome: "முகப்புக்குத் திரும்பு",
    followUpTitle: "நன்றாகப் புரிந்துகொள்ள உதவுங்கள்",
    getInstructions: "முதலுதவி வழிமுறைகளைப் பெறவும்",
    emergencyDisclaimer: "இந்த செயலி பொதுவான முதலுதவி வழிகாட்டுதலை மட்டுமே வழங்குகிறது। தீவிர காயங்களுக்கு எப்போதும் அவசர சேவைகளை அழைக்கவும்.",
    offlineReady: "ஆஃப்லைன் பயன்முறை கிடைக்கிறது",
    onlineStatus: "ஆன்லைன்",
    offlineStatus: "ஆஃப்லைன்",
    languageLabel: "மொழி",
    speakInstructions: "சத்தமாகப் படிக்கவும்",
    stopSpeaking: "படிப்பதை நிறுத்தவும்",
    step: "படி",
    important: "முக்கியம்"
  },
  fr: {
    appName: "RapidAid",
    tagline: "Guide de Premiers Secours Instantané Quand Chaque Seconde Compte",
    searchPlaceholder: "Décrivez les symptômes ou le type de blessure...",
    commonEmergencies: "Urgences Courantes",
    callAmbulance: "Appeler une Ambulance",
    shareLocation: "Partager Ma Position",
    voiceInput: "Entrée Vocale",
    stepByStep: "Instructions Étape par Étape",
    warning: "Avertissement",
    backToHome: "Retour à l'Accueil",
    followUpTitle: "Aidez-nous à mieux comprendre",
    getInstructions: "Obtenir les Instructions de Premiers Secours",
    emergencyDisclaimer: "Cette application fournit uniquement des conseils généraux de premiers secours. Appelez toujours les services d'urgence pour les blessures graves.",
    offlineReady: "Mode hors ligne disponible",
    onlineStatus: "En ligne",
    offlineStatus: "Hors ligne",
    languageLabel: "Langue",
    speakInstructions: "Lire à voix haute",
    stopSpeaking: "Arrêter la lecture",
    step: "Étape",
    important: "Important"
  }
};

// Export for use in other files (works with both module and script tag)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { firstAidDatabase, translations };
}
>>>>>>> 724e9c4ba5fc2b46dc35cb20e7f14f808041fa05
