const englishData = [
    {
        id: 'tech',
        topic: 'Technology',
        title: 'The Digital Dilemma: Navigating the Modern Web',
        text: `<p>In the 21st century, social media has revolutionized the way we communicate, effectively breaking down geographical barriers and allowing for instant connectivity across the globe. Platforms like Instagram, TikTok, and X have created a virtual town square where ideas, news, and culture are exchanged at lightning speed. However, this unprecedented digital convenience comes at a significant cost. Extensive studies conducted by universities and health organizations show that excessive screen time is directly linked to decreased attention spans, disrupted sleep patterns, and a rise in sedentary lifestyle-related health physics.</p>
        <p>For teenagers specifically, the pressure to maintain a perfectly curated online persona can be overwhelmingly intense. We live in a "highlight reel" culture where users predominantly share their best moments—vacations, achievements, and flattering photos—creating a distorted reality. This often leads to "social comparison theory," where passive consumption of such content results in deep-seated feelings of inadequacy, anxiety, and FOMO (Fear Of Missing Out). The constant feedback loop of likes and comments triggers dopamine release, similar to addictive substances, making it difficult to disconnect.</p>
        <p>Furthermore, the algorithm-driven nature of these platforms tends to create echo chambers, reinforcing existing beliefs and isolating users from diverse perspectives. It is becoming increasingly crucial for young people to develop "digital hygiene"—strategies to find a healthy balance between our digital lives and the real world. This includes setting strict screen time limits, engaging in offline hobbies, and critically evaluating the content we consume. Technology checks should serve as a tool for empowerment and education, rather than a master that controls our time and self-worth.</p>`,
        questions: [
            { type: 'mcq', text: 'What is the "highlight reel" culture described in the text?', options: ['A culture of watching sports highlights', 'Sharing only the best, positive moments of life', 'Posting unedited, raw videos', 'Highlighting text in books'], correct: 1 },
            { type: 'mcq', text: 'According to the text, what hormone is triggered by likes and comments?', options: ['Adrenaline', 'Melatonin', 'Dopamine', 'Cortisol'], correct: 2 },
            { type: 'mcq', text: 'What is "digital hygiene"?', options: ['Cleaning your phone screen', 'Strategies to balance online and offline life', 'Using antivirus software', 'Deleting all social media'], correct: 1 },
            { type: 'open', text: 'Explain how "echo chambers" might affect a teenager\'s worldview.', sample: 'Echo chambers limit exposure to diverse viewpoints, potentially making teenagers more closed-minded or reinforcing extreme beliefs.' }
        ],
        grammar: {
            title: 'Passive Voice & Tenses',
            questions: [
                { text: 'Rewrite: "Social media affects our sleep significantly."', correct: 'Our sleep is significantly affected by social media.' },
                { text: 'Identify the passive verb in: "Barriers are broken down by technology."', correct: 'are broken down' },
                { text: 'Change to Active: "The message was sent by Ali."', correct: 'Ali sent the message.' }
            ]
        },
        composition: 'Write an argumentative essay (200-250 words) discussing whether social media companies should be held responsible for the mental health of teenagers. Use specific examples.'
    },
    {
        id: 'env',
        topic: 'Environment',
        title: 'Our Plastic Planet: A Crisis of Convenience',
        text: `<p>Plastic pollution has unequivocally become one of the most pressing environmental crises of our time. Its footprint is everywhere: from the crushing depths of the Mariana Trench to the pristine, snow-capped peaks of Mount Everest, plastic waste is omnipresent. Since the 1950s, the production of plastic has outpaced that of almost every other material, with much of it designed to be thrown away after a single use. Items like straws, bags, bottles, and packaging account for a staggering portion of this debris, persisting in the environment for hundreds of years.</p>
        <p>The danger lies not just in the visible litter that clogs our rivers and blights our landscapes, but significantly in microplastics—tiny particles less than 5 millimeters in diameter. These originate from the breakdown of larger plastics or are manufactured as microbeads in cosmetics. They insidiously enter the food chain, consumed by plankton, then fish, and eventually ending up on our dinner plates. The long-term health effects of ingesting these synthetic polymers are still being studied, but the potential risks to human health are alarming.</p>
        <p>Meaningful change requires a massive, collective effort on a global scale. It is not enough to simply recycle; we must rethink our entire relationship with material consumption. Governments must enforce stricter regulations and bans on non-essential single-use plastics. Corporations must innovate sustainable, biodegradable packaging alternatives. And individuals must vote with their wallets, reducing consumption and adopting a zero-waste mindset. The future of our ecosystems depends on our ability to transition from a disposable culture to a circular economy.</p>`,
        questions: [
            { type: 'mcq', text: 'Where have traces of plastic been found according to the text?', options: ['Only in cities', 'From the Mariana Trench to Mount Everest', 'Only in the ocean', 'In recycling plants only'], correct: 1 },
            { type: 'mcq', text: 'What are microplastics?', options: ['Small plastic toys', 'Particles less than 5mm in diameter', 'Biodegradable plastic', 'Recycled plastic bottles'], correct: 1 },
            { type: 'mcq', text: 'What is the "circular economy" implied in the text?', options: ['A system where resources are reused and waste is minimized', 'An economy based on circles', 'Trading only with neighboring countries', 'Buying and selling plastic'], correct: 0 },
            { type: 'open', text: 'Why is recycling alone considered insufficient?', sample: 'Because production is too high and plastics persist for centuries; we need to reduce consumption and redesign systems.' }
        ],
        grammar: {
            title: 'Reported Speech',
            questions: [
                { text: 'Convert: "Plastic is everywhere," the scientist said.', correct: 'The scientist said that plastic was everywhere.' },
                { text: 'Convert: "We must rethink consumption," she urged.', correct: 'She urged that we must rethink consumption.' },
                { text: 'Report: "Don\'t litter," the sign says.', correct: 'The sign says not to litter.' }
            ]
        },
        composition: 'Write a descriptive essay about a walk on a beach that has been heavily polluted by plastic waste. Focus on sensory details (sight, smell, sound) and your emotional reaction.'
    },
    {
        id: 'resilience',
        topic: 'Mental Health',
        title: 'Building Resilience: The Art of Bouncing Back',
        text: `<p>Life is often compared to a rollercoaster, filled with exhilarating highs and daunting lows. For teenagers, these fluctuations can feel particularly intense as they navigate the complex transition from childhood to adulthood. Central to navigating this journey is "resilience"—the psychological ability to adapt to stress, adversity, and significant life changes. Resilience is not an innate trait that some are born with and others lack; rather, it is a skill that can be cultivated and strengthened over time, much like a muscle.</p>
        <p>Psychologists emphasise that resilience involves more than just "toughing it out" or suppressing emotions. True resilience requires emotional intelligence: the ability to identify, understand, and manage one's feelings. When facing a setback, such as a poor exam grade or a conflict with a friend, a resilient individual acknowledges their disappointment but does not let it define their self-worth. They view failure not as a permanent dead-end, but as a temporary detour and a valuable opportunity for learning and growth. This "growth mindset" is a powerful tool in overcoming obstacles.</p>
        <p>Building a support network is another pillar of resilience. No one is an island, and having trusted friends, family members, or mentors to lean on during difficult times is crucial. Furthermore, maintaining physical health through regular exercise, adequate sleep, and nutrition plays a surprisingly vital role in mental toughness. By developing these habits early, young people equip themselves with the armour needed to face the uncertainties of the future with confidence and optimism.</p>`,
        questions: [
            { type: 'mcq', text: 'According to the text, what is resilience compared to?', options: ['A fixed personality trait', 'A muscle that can be strengthened', 'A permanent dead-end', 'A rollercoaster ride'], correct: 1 },
            { type: 'mcq', text: 'What is a "growth mindset"?', options: ['Believing intelligence is fixed', 'Viewing failure as an opportunity to learn', 'Ignoring all negative emotions', 'Focusing only on success'], correct: 1 },
            { type: 'mcq', text: 'Which of the following is NOT mentioned as a way to build resilience?', options: ['Building a support network', 'Suppressing all emotions', 'Maintaining physical health', 'Cultivating emotional intelligence'], correct: 1 },
            { type: 'open', text: 'Explain the relationship between physical health and mental resilience.', sample: 'Physical habits like sleep and exercise support mental toughness, equipping people to face challenges.' }
        ],
        grammar: {
            title: 'Modal Verbs',
            questions: [
                { text: 'Complete: You ___ study hard to pass. (Obligation)', correct: 'must' },
                { text: 'Complete: She ___ be at home, the lights are on. (Deduction)', correct: 'must' },
                { text: 'Complete: I ___ swim when I was five. (Past Ability)', correct: 'could' }
            ]
        },
        composition: 'Write a reflective essay (200 words) about a challenge you faced and how you overcame it. What did you learn about yourself from that experience?'
    },
    {
        id: 'mars',
        topic: 'Space Exploration',
        title: 'The Red Planet: Humanity\'s Next Frontier',
        text: `<p>For centuries, the red glimmer of Mars in the night sky has captivated human imagination. Today, that fascination has evolved into a concrete scientific goal: to make humanity a multi-planetary species. Space agencies like NASA and private companies like SpaceX are locked in a race to put the first humans on Mars. This ambition is driven not just by the spirit of exploration, but by the desire to safeguard the future of consciousness by establishing a backup drive for civilization on another world.</p>
        <p>Data transmitted from rovers like Curiosity and Perseverance have revealed that Mars was once a wet, warm world potentially capable of supporting life. However, the current reality of the planet is harsh and unforgiving. The atmosphere is thin and composed mostly of carbon dioxide, the temperature averages a bone-chilling -60 degrees Celsius, and the surface is bombarded by deadly cosmic radiation. Any future colonists would need to live in pressurised habitats, grow their own food in hydroponic systems, and recycle every drop of water.</p>
        <p>The challenges of getting there are equally monumental. The journey takes six to nine months, during which astronauts would face muscle atrophy, psychological isolation, and radiation exposure. Yet, the potential rewards are immense. Colonising Mars could drive technological breakthroughs in recycling, energy efficiency, and medicine that would benefit life back on Earth. It represents the ultimate test of human ingenuity and our unyielding desire to push beyond the known horizon.</p>`,
        questions: [
            { type: 'mcq', text: 'Why is colonising Mars compared to a "backup drive"?', options: ['To store computer data', 'To safeguard human civilization in case of disaster on Earth', 'To drive rovers remotely', 'To back up the rover memory'], correct: 1 },
            { type: 'mcq', text: 'What does the text say about Mars\' past?', options: ['It was always frozen', 'It was once wet and warm', 'It was inhabited by aliens', 'It was a gas giant'], correct: 1 },
            { type: 'mcq', text: 'Which is a major challenge for the journey mentioned?', options: ['Lack of fuel', 'Muscle atrophy and radiation', 'Aliens attacking', 'Getting lost'], correct: 1 },
            { type: 'open', text: 'List three survival requirements for colonists living on Mars.', sample: 'Pressurised habitats, hydroponic food systems, and water recycling.' }
        ],
        grammar: {
            title: 'Conditionals (Type 1 & 2)',
            questions: [
                { text: 'Type 1: If we ___ (go) to Mars, it ___ (be) expensive.', correct: 'go / will be' },
                { text: 'Type 2: If I ___ (be) an astronaut, I ___ (travel) to space.', correct: 'were / would travel' },
                { text: 'Correct: If it rains, I would stay home.', correct: 'If it rains, I will stay home.' }
            ]
        },
        composition: 'Imagine you are one of the first settlers on Mars. Write a diary entry describing your first day on the Red Planet, the view, and your feelings.'
    },
    {
        id: 'ai',
        topic: 'Technology',
        title: 'The Rise of Artificial Intelligence: Friend or Foe?',
        text: `<p>Artificial Intelligence (AI) has rapidly transitioned from the realm of science fiction to the fabric of our daily reality. From the algorithms that curate our social media feeds to the voice assistants in our phones and the autonomous vehicles testing on our roads, AI is reshaping how we live, work, and interact. This technological revolution promises unprecedented efficiency, capable of analysing vast datasets to cure diseases, optimise energy consumption, and solve complex mathematical problems in seconds.</p>
        <p>However, this rapid advancement brings with it deep ethical dilemmas. One of the primary concerns is the displacement of jobs. As machines become capable of performing complex tasks—from driving trucks to writing code—millions of workers face the threat of redundancy. There is also the issue of "algorithmic bias," where AI systems trained on historical data inadvertently perpetuate racism, sexism, or other forms of discrimination. Furthermore, the prospect of "superintelligent" AI raises existential questions about control and human autonomy.</p>
        <p>Experts argue that the future depends on "human-centric" AI development. This means designing systems that augment human capabilities rather than replacing them. We must establish robust global regulations to ensure transparency and accountability. Education systems also need to adapt, focusing on teaching skills that are uniquely human—such as creativity, empathy, and complex ethical reasoning—which AI cannot easily replicate. The goal is a symbiotic relationship where technology serves humanity, not the other way around.</p>`,
        questions: [
            { type: 'mcq', text: 'What is "algorithmic bias"?', options: ['When an AI stops working', 'When AI perpetuates discrimination based on flawed data', 'When AI becomes too smart', 'When an algorithm refuses to run'], correct: 1 },
            { type: 'mcq', text: 'What is the "primary concern" regarding employment?', options: ['AI will demand higher wages', 'There will be too many jobs', 'Displacement of jobs/redundancy', 'AI will refuse to work'], correct: 2 },
            { type: 'mcq', text: 'What are "uniquely human" skills mentioned?', options: ['Calculation and speed', 'Memory and storage', 'Creativity, empathy, and ethical reasoning', 'Driving and flying'], correct: 2 },
            { type: 'open', text: 'Explain what "human-centric" AI means.', sample: 'Designing systems that support and enhance human abilities rather than replacing humans.' }
        ],
        grammar: {
            title: 'Relative Clauses',
            questions: [
                { text: 'Join: The robot is smart. It was built by Japan.', correct: 'The robot which was built by Japan is smart.' },
                { text: 'Join: This is the scientist. Her theory changed the world.', correct: 'This is the scientist whose theory changed the world.' },
                { text: 'The place ___ I work is nearby.', correct: 'where' }
            ]
        },
        composition: 'Write a balanced essay discussing the advantages and disadvantages of using AI in schools. Should students be allowed to use tools like ChatGPT?'
    }
];

const frenchData = [
    {
        id: 'env-fr',
        topic: 'Environnement',
        title: 'La Crise du Plastique : Une Menace pour notre Planète',
        text: `<p>La pollution plastique est devenue l'un des défis environnementaux les plus pressants de notre époque. Des profondeurs de l'océan aux sommets des montagnes, les déchets plastiques sont partout. Chaque année, des millions de tonnes de plastique finissent dans la nature, mettant en danger la faune et la flore.</p>
        <p>Le problème majeur réside dans les plastiques à usage unique, comme les pailles, les sacs et les bouteilles. Ces objets mettent des centaines d'années à se décomposer. De plus, ils se fragmentent en microplastiques, de minuscules particules qui entrent dans la chaîne alimentaire et peuvent nuire à la santé humaine.</p>
        <p>Pour protéger notre avenir, il est essentiel de réduire notre consommation de plastique. Nous devons privilégier les matériaux durables et encourager le recyclage à grande échelle. Le passage à une économie circulaire est la clé pour préserver nos écosystèmes.</p>`,
        questions: [
            { type: 'mcq', text: 'Quel est l\'un des défis environnementaux les plus pressants selon le texte ?', options: ['La pollution sonore', 'La pollution plastique', 'Le manque de soleil', 'La pluie'], correct: 1 },
            { type: 'mcq', text: 'Que sont les microplastiques ?', options: ['De grands sacs', 'De minuscules particules de plastique', 'Des jouets', 'Des bouteilles neuves'], correct: 1 },
            { type: 'mcq', text: 'Quelle est la clé pour préserver nos écosystèmes ?', options: ['L\'économie circulaire', 'Augmenter la consommation', 'Utiliser plus de plastique', 'Voyager en avion'], correct: 0 },
            { type: 'open', text: 'Pourquoi les plastiques à usage unique sont-ils particulièrement dangereux ?', sample: 'Ils mettent des centaines d\'années à se décomposer et se transforment en microplastiques dangereux.' }
        ],
        grammar: {
            title: 'Le Passé Composé et l\'Imparfait',
            questions: [
                { text: 'Mettez au passé composé : "Il ___ (finir) ses devoirs."', correct: 'a fini' },
                { text: 'Mettez à l\'imparfait : "Quand j\'___ (être) petit, je jouais au parc."', correct: 'étais' },
                { text: 'Donnez le participe passé de "faire" :', correct: 'fait' }
            ]
        },
        composition: 'Écrivez un texte argumentatif (150-200 mots) pour convaincre vos camarades de réduire l\'utilisation du plastique à l\'école.'
    },
    {
        id: 'tech-fr',
        topic: 'Technologie',
        title: 'Les Réseaux Sociaux : Entre Connexion et Isolement',
        text: `<p>Aujourd'hui, les réseaux sociaux occupent une place centrale dans la vie des adolescents. Ils permettent de rester en contact avec ses amis, de partager des moments de vie et de s'informer en temps réel. Cependant, cette omniprésence numérique comporte aussi des risques pour la santé mentale.</p>
        <p>La comparaison constante avec la vie "parfaite" des autres peut entraîner des sentiments d'insécurité et d'anxiété. De plus, le cyberharcèlement est un problème grave qui touche de nombreux jeunes. Il est donc primordial d'apprendre à utiliser ces outils avec discernement et de savoir déconnecter quand c'est nécessaire.</p>
        <p>En conclusion, la technologie doit rester un moyen de communication et non une source de stress. Une "hygiène numérique" équilibrée est indispensable pour profiter des avantages du web tout en préservant son bien-être.</p>`,
        questions: [
            { type: 'mcq', text: 'Quel est un avantage des réseaux sociaux mentionné dans le texte ?', options: ['S\'informer en temps réel', 'Dormir plus', 'Oublier ses amis', 'Étudier moins'], correct: 0 },
            { type: 'mcq', text: 'Quel sentiment peut provoquer la comparaison avec les autres ?', options: ['La joie', 'L\'insécurité et l\'anxiété', 'La faim', 'Le courage'], correct: 1 },
            { type: 'mcq', text: 'Que signifie "déconnecter" dans ce contexte ?', options: ['Éteindre la lumière', 'Arrêter d\'utiliser les outils numériques', 'Changer de téléphone', 'Appeler un ami'], correct: 1 },
            { type: 'open', text: 'Quels sont les dangers des réseaux sociaux pour les jeunes ?', sample: 'L\'insécurité, l\'anxiété issue de la comparaison sociale et le cyberharcèlement.' }
        ],
        grammar: {
            title: 'Les Pronoms Relatifs (qui, que, dont)',
            questions: [
                { text: 'Complétez : C\'est l\'ami ___ je t\'ai parlé.', correct: 'dont' },
                { text: 'Complétez : Le livre ___ est sur la table est à moi.', correct: 'qui' },
                { text: 'Complétez : Le film ___ j\'ai vu était superbe.', correct: 'que' }
            ]
        },
        composition: 'Les réseaux sociaux sont-ils bons ou mauvais pour les jeunes ? Donnez votre avis avec des arguments précis.'
    }
];

const arabicData = {
    texts: [
        {
            id: 'youth',
            topic: 'أدب / مجتمع',
            title: 'دور الشباب في بناء المجتمع',
            text: `<p>إن الشباب هم عماد الأمة وسر نهضتها، وهم القوة الدافعة نحو التغيير والتطوير. يتميز الشباب بالحماس الفياض والطاقة المتجددة التي تمكنهم من تحدي الصعاب وتحقيق المستحيل. في عصرنا الحالي، الذي يتسم بالتطور التكنولوجي المتسارع والعولمة، يقع على عاتق الشباب مسؤولية كبرى في بناء مجتمع متماسك ومتحضر، يحافظ على هويته وثقافته مع الانفتاح على العالم.</p>
            <p>لا يقتصر دورهم على التحصيل العلمي والتفوق الأكاديمي فحسب، بل يتعداه إلى المشاركة الفعالة في العمل التطوعي والخدمة الاجتماعية. فالشباب المثقف والواعي هو الذي يدرك حقوقه وواجباته، ويسعى جاهدًا لرفعة وطنه بين الأمم، سواء من خلال الانخراط في الجمعيات الأهلية، أو المحافظة على البيئة، أو نشر الوعي الصحي والثقافي. إنهم الجسر الذي يعبر عليه الوطن نحو مستقبل أكثر إشراقاً وعدلاً.</p>
            <p>ولكي يتمكن الشباب من أداء هذا الدور الريادي، لا بد من توفير البيئة الحاضنة لهم. وهذا يشمل تأمين فرص العمل، وتشجيع الإبداع والابتكار، وإشراكهم في صنع القرار. إن تهميش الشباب يؤدي إلى الإحباط والهجرة، مما يحرم الوطن من أهم طاقاته الإنتاجية. لذا، فإن الاستثمار في الشباب هو استثمار في المستقبل بحد ذاته.</p>`,
            questions: [
                { type: 'mcq', text: 'بماذا وصفت الفقرة الأولى الشباب؟', options: ['بالكسل والتراخي', 'عماد الأمة وسر نهضتها', 'محبين للسفر', 'مهتمين بالتكنولوجيا فقط'], correct: 1 },
                { type: 'mcq', text: 'ما هي النتيجة المذكورة لتهميش الشباب؟', options: ['السعادة والرخاء', 'النوم المبكر', 'الإحباط والهجرة', 'زيادة الإنتاج'], correct: 2 },
                { type: 'open', text: 'استخرج من النص مرادف كلمة "أساس".', sample: 'عماد' },
                { type: 'open', text: 'ما هو دور "البيئة الحاضنة" المذكور في النص؟', sample: 'توفير فرص العمل وتشجيع الإبداع وإشراكهم في صنع القرار.' }
            ],
            composition: 'اكتب مقالة (في حدود ٢٠٠ كلمة) تبين فيها كيف يمكن للشباب استخدام وسائل التواصل الاجتماعي لنشر الوعي حول قضية اجتماعية (مثل التنمر أو التلوث) في منطقتهم.'
        },
        {
            id: 'science',
            topic: 'علم / تكنولوجيا',
            title: 'أهمية العلم في حياة الشعوب',
            text: `<p>العلم هو النور الذي يضيء دروب الظلام، وهو السلاح الأقوى الذي تمتلكه الشعوب للارتقاء والتقدم. لم يعد العلم في عصرنا الحاضر مجرد ترف فكري، بل أصبح ضرورة ملحة لاستمرار الحياة وتحسين جودتها. فبالعلم تمكن الإنسان من قهر الأمراض الفتاكة، واختصار المسافات الشاسعة، وغزو الفضاء، وسبر أغوار المحيطات. إن الدول التي تولي اهتماماً كبيراً للبحث العلمي هي التي تتصدر المشهد العالمي اليوم.</p>
            <p>ولا يقتصر أثر العلم على الجوانب المادية والتكنولوجية فحسب، بل يمتد ليشمل بناء العقل البشري وتنمية التفكير النقدي. فالعلم يحرر العقل من الخرافات والأوهام، ويدفع الإنسان إلى التأمل والبحث عن الحقيقة. إنه يعزز قيم التسامح والحوار، حيث يبني أحكامه على الأدلة والبراهين لا على التعصب والجهل. ومن هنا، فإن نشر الثقافة العلمية في المجتمع هو السبيل الوحيد لبناء جيل واعٍ ومستنير.</p>
            <p>ومع ذلك، فإن للعلم وجهاً آخر إذا لم يقترن بالأخلاق. فالاختراعات الحديثة قد تكون نقمة إذا استخدمت في الحروب والدمار أو في تدمير البيئة. لذلك، يجب أن يسير العلم والأخلاق جنباً إلى جنب، لضمان تسخير المنجزات العلمية لخدمة البشرية وسعادتها، وليس لشقائها. إن مستقبلنا مرهون بمدى قدرتنا على الموازنة بين التطور العلمي والقيم الإنسانية السامية.</p>`,
            questions: [
                { type: 'mcq', text: 'ما هو الوصف الذي أطلق على العلم في بداية النص؟', options: ['السلاح الأقوى', 'المال الكثير', 'السفر البعيد', 'الطعام اللذيذ'], correct: 0 },
                { type: 'mcq', text: 'متى يكون العلم نقمة حسب النص؟', options: ['عندما يدرس في الجامعات', 'عندما يستخدم في الحروب وتدمير البيئة', 'عندما يكون صعباً', 'عندما ينشر التسامح'], correct: 1 },
                { type: 'open', text: 'كيف يساهم العلم في بناء العقل البشري؟', sample: 'يحرر العقل من الخرافات ويعزز التفكير النقدي والبحث عن الحقيقة.' },
                { type: 'open', text: 'اشرح العبارة: "العلم والأخلاق جنباً إلى جنب".', sample: 'أي ضرورة استخدام العلم للخير ولخدمة البشرية، وليس للأذى، فالأخلاق توجه العلم.' }
            ],
            composition: 'تخيل أنك عالم مخترع. اكتب نصاً (١٥٠-٢٠٠ كلمة) تصف فيه اختراعاً جديداً تتمنى تحقيقه لخدمة البشرية، مبيناً الفائدة التي سيقدمها وكيف سيغير حياة الناس.'
        },
        {
            id: 'pollution',
            topic: 'بيئة / مجتمع',
            title: 'خطر التلوث البيئي: صرخة الطبيعة',
            text: `<p>يواجه كوكبنا الأزرق اليوم تحدياً وجودياً يتمثل في التلوث البيئي الذي طال البر والبحر والجو. لم يعد هذا الخطر مجرد تحذيرات يطلقها العلماء، بل أصبح واقعاً ملموساً نعيشه في ارتفاع درجات الحرارة، وتغير المناخ، واختفاء مساحات شاسعة من الغابات. إن النشاط البشري الجائر، من حرق الوقود الأحفوري إلى رمي النفايات البلاستيكية في المحيطات، قد أخل بالتوازن الدقيق الذي حفظ الحياة على الأرض لملايين السنين.</p>
            <p>للتلوث آثار مدمرة على صحة الإنسان والكائنات الحية. فالهواء الملوث بالأبخرة السامة يسبب أمراضاً تنفسية خطيرة، والمياه الملوثة تنقل الأوبئة وتقضي على الثروة السمكية. حتى التربة لم تسلم من المبيدات الكيماوية التي تتسرب إلى غذائنا. إننا نشهد انقراضاً جماعياً لأنواع كثيرة من الحيوانات والنباتات التي فقدت مواطنها الطبيعية، مما يهدد بانهيار السلاسل الغذائية واختلال النظم البيئية بشكل لا رجعة فيه.</p>
            <p>إن إنقاذ كوكبنا يتطلب صحوة ضمير عالمية وتغييراً جذرياً في سلوكياتنا اليومية. لا بد من التحول نحو مصادر الطاقة النظيفة والمتجددة، مثل الطاقة الشمسية والرياح، وتبني ثقافة التدوير للحد من النفايات. المسؤولية مشتركة بين الحكومات التي يجب أن تفرض قوانين صارمة، والأفراد الذين عليهم ترشيد الاستهلاك والمحافظة على نظافة محيطهم. الحفاظ على البيئة ليس خياراً، بل هو واجب أخلاقي لضمان بقاء الأجيال القادمة.</p>`,
            questions: [
                { type: 'mcq', text: 'ما هو "التحدي الوجودي" المذكور في النص؟', options: ['الحروب', 'الفقر', 'التلوث البيئي', 'نقص المياه'], correct: 2 },
                { type: 'mcq', text: 'ماذا يسبب الهواء الملوث حسب النص؟', options: ['أمراضاً تنفسية خطيرة', 'زيادة الذكاء', 'تحسن المناخ', 'نمو الأشجار'], correct: 0 },
                { type: 'mcq', text: 'ما هو الحل المقترح للطاقة؟', options: ['زيادة حرق الفحم', 'التحول للطاقة النظيفة والمتجددة', 'إطفاء الأنوار دائماً', 'الاعتماد على النفط'], correct: 1 },
                { type: 'open', text: 'كيف يؤثر التلوث على السلاسل الغذائية؟', sample: 'يؤدي لانقراض الحيوانات وفقدان مواطنها، مما يسبب انهيار السلاسل الغذائية.' },
                { type: 'open', text: 'اذكر واجبين للأفراد تجاه البيئة.', sample: 'ترشيد الاستهلاك، المحافظة على النظافة، وتبني التدوير.' }
            ],
            composition: 'اكتب رسالة مفتوحة إلى سكان مدينتك (١٥٠ كلمة) تدعوهم فيها للمشاركة في حملة نظافة وتشجير، مبيناً أهمية ذلك لجمال المدينة وصحة سكانها.'
        },
        {
            id: 'reading',
            topic: 'ثقافة / تربية',
            title: 'سحر القراءة: مفتاح العقول',
            text: `<p>القراءة هي النافذة التي نطل منها على عوالم لم نزرها، وحيوات لم نعشها. إنها ليست مجرد عملية فك للرموز والحروف، بل هي رحلة عقلية وروحية تغذي الفكر وتهذب الوجدان. في كل كتاب نقرأه، نضيف إلى عمرنا أعماراً، وإلى خبرتنا تجارب الآخرين وحكمتهم. الأمة التي تقرأ هي أمة تملك مفاتيح المستقبل، لأن المعرفة هي القوة الحقيقية في هذا العصر.</p>
            <p>في ظل طغيان التكنولوجيا ووسائل التواصل الاجتماعي، تراجع للاسف شغف المطالعة لدى الكثير من الشباب. لقد استبدلوا الكتاب الورقي بالشاشات المضيئة التي تقدم معلومات سريعة وسطحية، مما أدى إلى ضعف التركيز وتراجع المخزون اللغوي. إن القراءة العميقة تتطلب صبراً وتأنياً، وهي مهارة ضرورية لتنمية التفكير التحليلي والقدرة على التعبير. الكتاب هو الصديق الذي لا يخون، والمعلم الذي لا يمل.</p>
            <p>لإعادة الاعتبار للقراءة، يجب أن نجعلها عادة يومية وجزءاً من أسلوب حياتنا. يبدأ ذلك من البيت والمدرسة، بتوفير الكتب المشوقة وتشجيع النقاش حولها. علينا أن ندرك أن القراءة ليست واجباً مدرسياً ينتهي بانتهاء الامتحان، بل هي متعة وغذاء للروح لا ينقطع. كما قال المتنبي: "أعز مكان في الدنى سرج سابح ... وخير جليس في الزمان كتاب".</p>`,
            questions: [
                { type: 'mcq', text: 'بماذا شبه الكاتب الكتاب في نهاية الفقرة الثانية؟', options: ['بالعدو', 'بالصديق الذي لا يخون', 'بالحمل الثقيل', 'بالنافذة المغلقة'], correct: 1 },
                { type: 'mcq', text: 'ما هي مشكلة المعلومات التي تقدمها الشاشات حسب النص؟', options: ['سريعة وسطحية', 'عميقة ومفيدة', 'كاذبة دائماً', 'نادرة'], correct: 0 },
                { type: 'mcq', text: 'كيف نضيف "إلى عمرنا أعماراً"؟', options: ['بالرياضة', 'بالنوم', 'بالقراءة واكتساب تجارب الآخرين', 'بالسفر'], correct: 2 },
                { type: 'open', text: 'لماذا تعتبر القراءة مهارة ضرورية للتفكير؟', sample: 'لأنها تنمي التفكير التحليلي والقدرة على التعبير وتتطلب صبراً وتأنياً.' },
                { type: 'open', text: 'اشرح بيت المتنبي المذكور في النص.', sample: 'يمدح الفروسية والكتاب، معتبراً أن الكتاب هو أفضل صاحب في كل الأزمان.' }
            ],
            composition: 'لخص كتاباً أو قصة قرأتها وأعجبتك (أو فيلم شاهدته)، مركزاً على الشخصية الرئيسية والدرس المستفاد من القصة.'
        },
        {
            id: 'tolerance',
            topic: 'تربية مدنية / أخلاق',
            title: 'التسامح والعيش المشترك',
            text: `<p>التسامح هو أرقى الصفات الإنسانية، وهو الركيزة الأساسية التي تبنى عليها المجتمعات المتحضرة. لا يعني التسامح الضعف أو التنازل عن الحقوق، بل يعني القدرة على قبول الاختلاف واحترام الرأي الآخر، والتعايش بسلام مع من يختلفون معنا في الدين أو العرق أو الفكر. إن التنوع في المجتمع هو مصدر غنى وقوة، وليس سبباً للخلاف والشقاق، فالألوان المختلفة هي التي ترسم لوحة الحياة الجميلة.</p>
            <p>يعاني عالمنا اليوم من موجات التعصب والكراهية التي تفرق الشعوب وتشع الحروب. والسبب في ذلك يعود غالباً إلى الجهل بالآخر والخوف منه. العيش المشترك يتطلب منا مد جسور التواصل والحوار، والتركيز على القواسم المشتركة التي تجمعنا كبشر. إننا جميعاً شركاء في هذا الوطن وفي هذا الكوكب، ومصيرنا واحد. السلام لا يبدأ في المؤتمرات الدولية، بل يبدأ في قلوبنا وفي تعاملنا اليومي مع جيراننا وزملائنا.</p>
            <p>لنربي الأجيال القادمة على ثقافة المحبة وقبول الآخر. فلنعلمهم أن الاختلاف في الرأي لا يفسد للود قضية، وأن الإنسان أخو الإنسان أينما كان. إن المجتمعات التي يسودها التسامح هي المجتمعات الأكثر استقراراً وازدهاراً، حيث تتضافر جهود جميع أبنائها لبناء مستقبل مشرق. فلنكن دعاة سلام، ولنزرع بذور الأمل والوئام في كل مكان.</p>`,
            questions: [
                { type: 'mcq', text: 'كيف عرف النص "التسامح"؟', options: ['الضعف والخوف', 'التنازل عن الحقوق', 'قبول الاختلاف واحترام الآخر', 'تجاهل الناس'], correct: 2 },
                { type: 'mcq', text: 'ما هو سبب التعصب والكراهية غالباً؟', options: ['الجهل بالآخر والخوف منه', 'كثرة المال', 'التعليم العالي', 'السفر'], correct: 0 },
                { type: 'mcq', text: 'أين يبدأ السلام الحقيقي حسب النص؟', options: ['في التلفزيون', 'في القلوب والتعامل اليومي', 'في الحرب', 'في الكتب'], correct: 1 },
                { type: 'open', text: 'لماذا التنوع مصدر قوة للمجتمع؟', sample: 'لأنه يغني المجتمع بالثقافات والآراء المختلفة مثل ألوان اللوحة، ويحفز التطوير.' },
                { type: 'open', text: 'اشرح العبارة: "الاختلاف في الرأي لا يفسد للود قضية".', sample: 'أي يمكننا أن نختلف في أفكارنا ونبقى أصدقاء نحترم بعضنا البعض.' }
            ],
            composition: 'اكتب قصة قصيرة (واقعية أو خيالية) عن صديقين اختلفا في الرأي حول موضوع معين، وكيف تمكنا من حل الخلاف وحافظا على صداقتهما.'
        }
    ],
    // Adding correct answers for social studies MCQs where possible, or keeping them as specific Qs
    socialStudies: {
        history: [
            { q: 'ما هو السبب المباشر للحرب العالمية الأولى؟', options: ['غزو بولندا', 'اغتيال ولي عهد النمسا', 'الثورة الفرنسية', 'سقوط جدار برلين'], correct: 1 },
            { q: 'متى أعلن استقلال لبنان؟', options: ['1920', '1943', '1975', '2000'], correct: 1 },
            { q: 'من هو أول رئيس للجمهورية اللبنانية بعد الاستقلال؟', options: ['بشار الخوري', 'كميل شمعون', 'رياض الصلح', 'فؤاد شهاب'], correct: 0 }
        ],
        geography: [
            { q: 'ما هي عاصمة لبنان؟', options: ['طرابلس', 'صيدا', 'بيروت', 'صور'], correct: 2 },
            { q: 'يقع لبنان على ساحل:', options: ['البحر الأحمر', 'البحر الأبيض المتوسط', 'البحر الميت', 'المحيط الأطلسي'], correct: 1 },
            { q: 'أعلى قمة في لبنان هي:', options: ['القرنة السوداء', 'جبل صنين', 'جبل الشيخ', 'جبل الباروك'], correct: 0 }
        ],
        civics: [
            { q: 'ما هي السلطة التي تشرع القوانين؟', options: ['السلطة التنفيذية', 'السلطة التشريعية', 'السلطة القضائية', 'السلطة العسكرية'], correct: 1 },
            { q: 'سن الانتخاب في لبنان هو:', options: ['18 سنة', '20 سنة', '21 سنة', '25 سنة'], correct: 2 }
        ]
    }
};

// Bank of 100+ Unique Arabic Questions
const challengeQuestionBank = [
    { q: 'ما هي عاصمة فرنسا؟', options: ['لندن', 'برلين', 'باريس', 'مدريد'], correct: 2 },
    { q: 'H2O هو الرمز الكيميائي لـ:', options: ['الذهب', 'الماء', 'الأكسجين', 'الفضة'], correct: 1 },
    { q: 'من هو مؤلف "روميو وجولييت"؟', options: ['شكسبير', 'ديكنز', 'هيمنغواي', 'توين'], correct: 0 },
    { q: 'أكبر كوكب في مجموعتنا الشمسية هو:', options: ['الأرض', 'المريخ', 'المشتري', 'زحل'], correct: 2 },
    { q: 'في أي عام انتهت الحرب العالمية الثانية؟', options: ['1940', '1945', '1950', '1939'], correct: 1 },
    { q: 'عملة اليابان هي:', options: ['اليوان', 'الوان', 'الين', 'الدولار'], correct: 2 },
    { q: 'ما هو العضو الذي يضخ الدم في جسم الإنسان؟', options: ['الرئة', 'الدماغ', 'القلب', 'الكبد'], correct: 2 },
    { q: 'تقع الأهرامات الكبرى في:', options: ['مصر', 'المكسيك', 'الصين', 'البيرو'], correct: 0 },
    { q: 'الديمقراطية تعني حكم:', options: ['الملك', 'الجيش', 'الشعب', 'القلة'], correct: 2 },
    { q: 'درجة غليان الماء هي:', options: ['50°C', '90°C', '100°C', '120°C'], correct: 2 },
    { q: 'من رسم الموناليزا؟', options: ['فان جوخ', 'بيكاسو', 'دا فينشي', 'رامبرانت'], correct: 2 },
    { q: 'أطول نهر في العالم هو:', options: ['الأمازون', 'النيل', 'المسيسيبي', 'يانغتسي'], correct: 1 },
    { q: 'تحتاج النباتات لعملية التركيب الضوئي غاز:', options: ['الأكسجين', 'النيتروجين', 'ثاني أكسيد الكربون', 'الهيليوم'], correct: 2 },
    { q: 'عدد قارات العالم هو:', options: ['5', '6', '7', '8'], correct: 2 },
    { q: 'يُلقب "الكوكب الأحمر" بـ:', options: ['الزهرة', 'المريخ', 'المشتري', 'عطارد'], correct: 1 },
    { q: 'أي من الحيوانات التالية من الثدييات؟', options: ['القرش', 'الأفعى', 'الحوت', 'النسر'], correct: 2 },
    { q: 'عكس كلمة "قديم" هو:', options: ['عتيق', 'حديث', 'بالي', 'ماضي'], correct: 1 },
    { q: 'حاصل ضرب 11 × 11 يساوي:', options: ['120', '121', '122', '100'], correct: 1 },
    { q: 'تم اعتماد الإعلان العالمي لحقوق الإنسان من قبل:', options: ['الناتو', 'الأمم المتحدة', 'الاتحاد الأوروبي', 'أوبك'], correct: 1 },
    { q: 'نال لبنان استقلاله عام:', options: ['1943', '1945', '1920', '1975'], correct: 0 },
    { q: 'أين تقع مدينة البتراء؟', options: ['لبنان', 'الأردن', 'سوريا', 'العراق'], correct: 1 },
    { q: 'ما هو أسرع حيوان بري؟', options: ['الأسد', 'النمر', 'الفهد', 'الغزال'], correct: 2 },
    { q: 'كم عدد ألوان قوس قزح؟', options: ['5', '6', '7', '8'], correct: 2 },
    { q: 'من هو مؤسس علم الجبر؟', options: ['ابن سينا', 'الخوارزمي', 'الفارابي', 'ابن الهيثم'], correct: 1 },
    { q: 'ما هي عاصمة لبنان؟', options: ['صيدا', 'طرابلس', 'بيروت', 'صور'], correct: 2 },
    { q: 'أي فيتامين نحصل عليه من الشمس؟', options: ['فيتامين C', 'فيتامين D', 'فيتامين A', 'فيتامين B'], correct: 1 },
    { q: 'ما هو المعدن السائل في درجة حرارة الغرفة؟', options: ['الذهب', 'الفضة', 'الزئبق', 'الحديد'], correct: 2 },
    { q: 'كم عدد أيام السنة الكبيسة؟', options: ['365', '366', '360', '364'], correct: 1 },
    { q: 'من اخترع المصباح الكهربائي؟', options: ['تيسلا', 'أديسون', 'بيل', 'أينشتاين'], correct: 1 },
    { q: 'أين يقع برج خليفة؟', options: ['الرياض', 'دبي', 'الدوحة', 'الكويت'], correct: 1 },
    { q: 'ما هي عاصمة إيطاليا؟', options: ['ميلانو', 'ناولي', 'روما', 'البندقية'], correct: 2 },
    { q: 'كم عدد لاعبي فريق كرة القدم؟', options: ['9', '10', '11', '12'], correct: 2 },
    { q: 'ما هو الذهب الأسود؟', options: ['الفحم', 'النفط', 'الحديد', 'الماس'], correct: 1 },
    { q: 'ما هو الحيوان الذي يُلقب بسفينة الصحراء؟', options: ['الحصان', 'الجمل', 'الفيل', 'الأسد'], correct: 1 },
    { q: 'من هو أول إنسان سار على سطح القمر؟', options: ['يوري غاغارين', 'نيل أرمسترونغ', 'بز ألدرين', 'مايكل كولينز'], correct: 1 },
    { q: 'ما هي أكبر محيطات العالم؟', options: ['الهندي', 'الأطلسي', 'الهادي', 'المتجمد'], correct: 2 },
    { q: 'ما هي لغة البرازيل الرسمية؟', options: ['الإسبانية', 'البرتغالية', 'الفرنسية', 'الإنكليزية'], correct: 1 },
    { q: 'كم عدد عظام جسم الإنسان البالغ؟', options: ['200', '206', '210', '215'], correct: 1 },
    { q: 'أين يقع تمثال الحرية؟', options: ['واشنطن', 'نيويورك', 'لوس أنجلوس', 'شيكاغو'], correct: 1 },
    { q: 'من هو كاتب مسرحية "مدرسة المشاغبين"؟', options: ['عادل إمام', 'علي سالم', 'سمير غانم', 'سعيد صالح'], correct: 1 },
    { q: 'ما هو العنصر الكيميائي O؟', options: ['أوزون', 'أكسجين', 'أوسميوم', 'أوليفين'], correct: 1 },
    { q: 'ما هي العملة المستخدمة في المملكة المتحدة؟', options: ['اليورو', 'الدولار', 'الجنيه الإسترليني', 'الفرنك'], correct: 2 },
    { q: 'ما هو الغاز الذي يشكل النسبة الأكبر في الغلاف الجوي؟', options: ['الأكسجين', 'النيتروجين', 'الهيدروجين', 'الكربون'], correct: 1 },
    { q: 'من بنى تاج محل؟', options: ['أكبر', 'جهانكير', 'شاه جيهان', 'أورنكزيب'], correct: 2 },
    { q: 'ما هو الحيوان الذي لا يشرب الماء؟', options: ['الجمل', 'الجرذ الكنغري', 'السلحفاة', 'الضب'], correct: 1 },
    { q: 'كم سنة استمر الانتداب الفرنسي على لبنان؟', options: ['20', '23', '25', '30'], correct: 1 },
    { q: 'ما هي عاصمة ألمانيا؟', options: ['ميونيخ', 'فرانكفورت', 'برلين', 'هامبورغ'], correct: 2 },
    { q: 'ما هو اسم صوت الحصان؟', options: ['نهيق', 'صحيح', 'صهيل', 'زئير'], correct: 2 },
    { q: 'كم عدد أسنان الإنسان البالغ؟', options: ['28', '30', '32', '34'], correct: 2 },
    { q: 'من هو مخترع الهاتف؟', options: ['غراهام بيل', 'ماركوني', 'أديسون', 'مورس'], correct: 0 },
    { q: 'أين تقع الكعبة المشرفة؟', options: ['مكة المكرمة', 'المدينة المنورة', 'الرياض', 'جدة'], correct: 0 },
    { q: 'ما هو أطول سور في العالم؟', options: ['سور الصين العظيم', 'سور برلين', 'سور عكا', 'سور الكرملين'], correct: 0 },
    { q: 'ما هي أصغر دولة في العالم؟', options: ['موناكو', 'الفاتيكان', 'قطر', 'البحرين'], correct: 1 },
    { q: 'ما هو المعدن الأغلى في العالم؟', options: ['الذهب', 'البلاتين', 'الماس', 'الروديوم'], correct: 3 }, // Often considered Rhodium/Antimatter technically but practically implies precious metals
    { q: 'كم عدد قلوب الأخطبوط؟', options: ['1', '2', '3', '4'], correct: 2 },
    { q: 'ما هي عاصمة روسيا؟', options: ['سانت بطرسبرغ', 'موسكو', 'كييف', 'مينسك'], correct: 1 },
    { q: 'من هو عميد الأدب العربي؟', options: ['نجيب محفوظ', 'طه حسين', 'توفيق الحكيم', 'جبران خليل جبران'], correct: 1 },
    { q: 'ما هي القارة السمراء؟', options: ['آسيا', 'أفريقيا', 'أمريكا', 'أوروبا'], correct: 1 },
    { q: 'كم عدد أضلاع المثلث؟', options: ['2', '3', '4', '5'], correct: 1 },
    { q: 'ما هو حاصل جمع زوايا المثلث؟', options: ['90', '180', '360', '100'], correct: 1 },
    { q: 'ما هو الكوكب الأقرب للشمس؟', options: ['عطارد', 'الزهرة', 'الأرض', 'المريخ'], correct: 0 },
    { q: 'ما هي عاصمة مصر؟', options: ['الإسكندرية', 'الجيزة', 'القاهرة', 'أسوان'], correct: 2 },
    { q: 'من هو فاتح القسطنطينية؟', options: ['صلاح الدين', 'محمد الفاتح', 'سليمان القانوني', 'عمر بن الخطاب'], correct: 1 },
    { q: 'ما هو المكون الرئيسي للزجاج؟', options: ['الحديد', 'الرمل', 'الخشب', 'البلاستيك'], correct: 1 },
    { q: 'كم عدد أرجل العنكبوت؟', options: ['6', '8', '10', '12'], correct: 1 },
    { q: 'ما هي عاصمة إسبانيا؟', options: ['برشلونة', 'إشبيلية', 'مدريد', 'فالنسيا'], correct: 2 },
    { q: 'من هو مكتشف الجاذبية؟', options: ['غاليليو', 'أينشتاين', 'نيوتن', 'كوبرنيكوس'], correct: 2 },
    { q: 'ما هو أكبر حيوان في العالم؟', options: ['الفيل', 'الحوت الأزرق', 'الزرافة', 'القرش'], correct: 1 },
    { q: 'في أي قارة يقع لبنان؟', options: ['أوروبا', 'أفريقيا', 'آسيا', 'أستراليا'], correct: 2 },
    { q: 'ما هو لون دم الأخطبوط؟', options: ['أحمر', 'أزرق', 'أخضر', 'أسود'], correct: 1 },
    { q: 'ما هي أسرع وسيلة مواصلات؟', options: ['القطار', 'السيارة', 'الطائرة', 'السفينة'], correct: 2 },
    { q: 'كم عدد السجدات في القرآن الكريم؟', options: ['10', '12', '15', '14'], correct: 2 }, // Different schools, usually 15
    { q: 'ما هو الحيوان الذي ينام وعيناه مفتوحتان؟', options: ['السمك', 'القط', 'الكلب', 'الحصان'], correct: 0 },
    { q: 'أين يقع برج إيفل؟', options: ['لندن', 'باريس', 'برلين', 'روما'], correct: 1 },
    { q: 'ما هو الغاز المستخدم في إطفاء الحرائق؟', options: ['الأكسجين', 'ثاني أكسيد الكربون', 'الهيدروجين', 'الهيليوم'], correct: 1 },
    { q: 'كم عدد لاعبي كرة السلة في الملعب لكل فريق؟', options: ['5', '6', '7', '11'], correct: 0 },
    { q: 'ما هي الدولة التي تشتهر بالسوشي؟', options: ['الصين', 'كوريا', 'اليابان', 'تايلاند'], correct: 2 },
    { q: 'من هو مؤلف سلسلة "هاري بوتر"؟', options: ['تولكين', 'رولينج', 'كينج', 'مارتن'], correct: 1 },
    { q: 'ما هو أثقل حيوان بري؟', options: ['وحيد القرن', 'الفيل', 'فرس النهر', 'الدب'], correct: 1 },
    { q: 'ما هي عاصمة الصين؟', options: ['شنغهاي', 'بكين', 'هونغ كونغ', 'ووهان'], correct: 1 },
    { q: 'كم عدد أشهر السنة؟', options: ['10', '11', '12', '13'], correct: 2 },
    { q: 'ما هو الشيء الذي كلما زاد نقص؟', options: ['المال', 'العمر', 'الوزن', 'الطول'], correct: 1 },
    { q: 'ما هو البيت الذي ليس فيه أبواب ولا نوافذ؟', options: ['بيت الشعر', 'بيت النمل', 'بيت العنكبوت', 'الكهف'], correct: 0 },
    { q: 'ما هو الحيوان الذي يُعرف بملك الغابة؟', options: ['النمر', 'الأسد', 'الفهد', 'الذئب'], correct: 1 },
    { q: 'كم عدد حلقات العلم الأولمبي؟', options: ['4', '5', '6', '7'], correct: 1 },
    { q: 'ما هي عاصمة الأردن؟', options: ['إربد', 'العقبة', 'عمان', 'الزرقاء'], correct: 2 },
    { q: 'من هو أول رئيس للولايات المتحدة؟', options: ['لينكولن', 'واشنطن', 'جيفرسون', 'روزفلت'], correct: 1 },
    { q: 'ما هو أكبر طائر في العالم؟', options: ['النسر', 'النعامة', 'البطريق', 'الطاووس'], correct: 1 },
    { q: 'كم عدد الكواكب في النظام الشمسي؟', options: ['7', '8', '9', '10'], correct: 1 },
    { q: 'ما هو الحيوان الذي له ذاكرة قوية؟', options: ['الجمل', 'الفيل', 'الكلب', 'الدلفين'], correct: 1 },
    { q: 'أين تقع جبال الألب؟', options: ['آسيا', 'أفريقيا', 'أوروبا', 'أمريكا'], correct: 2 },
    { q: 'ما هو اسم صوت الأفعى؟', options: ['فحيح', 'نعيق', 'زئير', 'صهيل'], correct: 0 },
    { q: 'ما هو أسرع كوكب يدور حول الشمس؟', options: ['الأرض', 'المشتري', 'عطارد', 'الزهرة'], correct: 2 },
    { q: 'كم عدد ألوان علم لبنان؟', options: ['2', '3', '4', '5'], correct: 1 }, // Red, White, Green (3)
    { q: 'ما هي عاصمة سوريا؟', options: ['حلب', 'دمشق', 'حمص', 'اللاذقية'], correct: 1 },
    { q: 'من اخترع الديناميت؟', options: ['أينشتاين', 'نوبل', 'نيوتن', 'باسكال'], correct: 1 },
    { q: 'ما هو الحيوان الذي يموت إذا قطع ذيله؟', options: ['السحلية', 'الحصان', 'الفأر', 'التمساح'], correct: 1 },
    { q: 'ما هي وحدة قياس الصوت؟', options: ['واط', 'فولت', 'ديسيبل', 'هرتز'], correct: 2 },

    // --- LEBANON & SECURITY SPECIAL ---
    { q: 'متى نال لبنان استقلاله؟', options: ['22 تشرين الثاني 1943', '1 آب 1945', '25 أيار 2000', '6 أيار 1916'], correct: 0 },
    { q: 'ما هو عيد الجيش اللبناني؟', options: ['1 آب', '22 تشرين الثاني', '25 أيار', '6 كانون الثاني'], correct: 0 },
    { q: 'من هو قائد الجيش اللبناني الأول؟', options: ['فؤاد شهاب', 'ميشال سليمان', 'إميل لحود', 'جان قهوجي'], correct: 0 },
    { q: 'كم عدد النواب في البرلمان اللبناني؟', options: ['100', '128', '99', '150'], correct: 1 },
    { q: 'ما مدة ولاية رئيس الجمهورية اللبنانية؟', options: ['4 سنوات', '5 سنوات', '6 سنوات', '7 سنوات'], correct: 2 },
    { q: 'أين يقع قصر بعبدا الرئاسي؟', options: ['بيروت', 'جبل لبنان', 'الشمال', 'الجنوب'], correct: 1 },
    { q: 'ما هي أعلى قمة في لبنان؟', options: ['صنين', 'الباروك', 'القرنة السوداء', 'الكنيسة'], correct: 2 },
    { q: 'ما هو أطول نهر في لبنان؟', options: ['الليطاني', 'العاصي', 'الوزاني', 'الكلب'], correct: 0 },
    { q: 'أين تقع قلعة بعلبك؟', options: ['البقاع', 'الشمال', 'الجنوب', 'جبل لبنان'], correct: 0 },
    { q: 'من بنى قلعة صيدا البحرية؟', options: ['الرومان', 'الصليبيون', 'الفينيقيون', 'العثمانيون'], correct: 1 },
    { q: 'ما هي العملة الوطنية في لبنان؟', options: ['الدولار', 'الين', 'ليرة لبنانية', 'دينار'], correct: 2 },
    { q: 'ما هو دور قوى الأمن الداخلي؟', options: ['حماية الحدود', 'حفظ الأمن في الداخل', 'الدفاع الجوي', 'الهجوم الخارجي'], correct: 1 },
    { q: 'متى تأسست قوى الأمن الداخلي في لبنان؟', options: ['1860', '1943', '1990', '1861'], correct: 3 }, // 1861 Gendarmerie
    { q: 'ما هو شعار الجمهورية اللبنانية؟', options: ['أرزة خضراء', 'أرزة حمراء', 'سيف ودرع', 'نسر'], correct: 0 },
    { q: 'كم عدد المحافظات في لبنان (حتى 2023)؟', options: ['6', '8', '9', '5'], correct: 2 },
    { q: 'ما هي عاصمة الشمال؟', options: ['عكار', 'زغرتا', 'طرابلس', 'بترون'], correct: 2 },
    { q: 'ما هي عاصمة الجنوب؟', options: ['صور', 'صيدا', 'النبطية', 'جزين'], correct: 1 },
    { q: 'أين تقع مغارة جعيتا؟', options: ['كسروان', 'المتن', 'عاليه', 'الشوف'], correct: 0 },
    { q: 'من هو واضع النشيد الوطني اللبناني؟', options: ['رشيد نخلة', 'وديع الصافي', 'فيروز', 'سعيد عقل'], correct: 0 },
    { q: 'ما هي مدينة الشمس؟', options: ['بيروت', 'صور', 'بعلبك', 'جبيل'], correct: 2 },
    { q: 'ما هو الميناء الفينيقي الشهير بتصدير الأبجدية؟', options: ['صيدا', 'صور', 'جبيل', 'طرابلس'], correct: 2 },
    { q: 'أين يقع المقر الصيفي لرئيس الجمهورية اللبنانية؟', options: ['بعبدا', 'بيت الدين', 'الروشة', 'الحمرا'], correct: 1 },
    { q: 'كم عدد ألوان العلم اللبناني؟', options: ['2', '3', '4', '5'], correct: 1 }, // أحمر، أبيض، أخضر (3)
    { q: 'ماذا يرمز اللون الأحمر في العلم اللبناني؟', options: ['السلام', 'الخلاص', 'دماء الشهداء', 'الثلج'], correct: 2 },
    { q: 'ماذا يرمز اللون الأبيض في العلم اللبناني؟', options: ['السلام والثلج', 'الحرب', 'القوة', 'الدم'], correct: 0 },
    { q: 'ماذا ترمز الأرزة في العلم اللبناني؟', options: ['الخلود والصمود', 'الثروة', 'الزراعة', 'التجارة'], correct: 0 },
    { q: 'ما هي السلطة التشريعية في لبنان؟', options: ['مجلس الوزراء', 'مجلس النواب', 'القضاء', 'البلديات'], correct: 1 },
    { q: 'ما هي السلطة التنفيذية في لبنان؟', options: ['مجلس النواب', 'مجلس الوزراء', 'الجيش', 'المحاكم'], correct: 1 },
    { q: 'أين يقع مقر مجلس النواب اللبناني؟', options: ['ساحة النجمة - بيروت', 'بعبدا', 'جونيه', 'الأشرفية'], correct: 0 },
    { q: 'أين يقع مقر رئاسة مجلس الوزراء اللبناني؟', options: ['السراي الكبير', 'قصر بعبدا', 'عين التينة', 'وزارة الدفاع'], correct: 0 },
    { q: 'ما هو الرمز الهاتفي الدولي للبنان؟', options: ['+961', '+963', '+90', '+1'], correct: 0 },
    { q: 'ما هو الاسم القديم لمدينة بيروت؟', options: ['بيريتوس', 'صيدون', 'تيروس', 'بيبلوس'], correct: 0 },
    { q: 'متى التحرير (عيد المقاومة والتحرير)؟', options: ['25 أيار 2000', '14 آذار 2005', '13 نيسان 1975', '22 تشرين الثاني'], correct: 0 },
    { q: 'من هو أول رئيس للبنان بعد الاستقلال؟', options: ['بشارة الخوري', 'كميل شمعون', 'رياض الصلح', 'شارل حلو'], correct: 0 },
    { q: 'من هو أول رئيس حكومة بعد الاستقلال؟', options: ['عبد الحميد كرامي', 'رياض الصلح', 'صائب سلام', 'رشيد كرامي'], correct: 1 },
    { q: 'كم تبلغ مساحة لبنان تقريباً؟', options: ['10452 كم²', '20000 كم²', '5000 كم²', '15000 كم²'], correct: 0 },
    { q: 'أي دولة تحد لبنان من الشمال والشرق؟', options: ['سوريا', 'فلسطين', 'تركيا', 'الأردن'], correct: 0 },
    { q: 'أي دولة تحد لبنان من الجنوب؟', options: ['فلسطين', 'سوريا', 'قبرص', 'مصر'], correct: 0 },
    { q: 'ما هو البحر الذي يقع عليه لبنان؟', options: ['الأحمر', 'الميت', 'المتوسط', 'الأسود'], correct: 2 },
    { q: 'ما اسم الغابة الشهيرة بأرز الرب؟', options: ['أرز بشري', 'الباروك', 'تنورين', 'جاج'], correct: 0 },
    { q: 'ما هي ثاني أكبر مدينة في لبنان؟', options: ['طرابلس', 'صيدا', 'زحلة', 'جونيه'], correct: 0 },
    { q: 'ما هي المدينة التي تشتهر بقصر موسى؟', options: ['بعلبك', 'دير القمر', 'بيت الدين', 'جزين'], correct: 2 }, // Near Beit ed-Dine
    { q: 'ما هي عاصمة البقاع؟', options: ['زحلة', 'بعلبك', 'شتورا', 'رياق'], correct: 0 },
    { q: 'أين يقع متحف جبران خليل جبران؟', options: ['بشري', 'زغرتا', 'البترون', 'الكورة'], correct: 0 },
    { q: 'ما هو اللقب الذي أطلق على بيروت؟', options: ['أم الدنيا', 'ست الدنيا', 'فيحاء', 'مدينة السلام'], correct: 1 },
    { q: 'ما هو جهاز الأمن العام اللبناني؟', options: ['جهاز استخبارات وأمن', 'شرطة مرور', 'جيش', 'إطفاء'], correct: 0 },
    { q: 'ما هو دور أمن الدولة في لبنان؟', options: ['حفظ أمن المؤسسات ومكافحة التجسس', 'تنظيم السير', 'مراقبة الحدود', 'حماية الغابات'], correct: 0 },
    { q: 'ما هي عقوبة الخيانة العظمى؟', options: ['الإعدام أو السجن المؤبد', 'غرامة مالية', 'النفي', 'خدمة مجتمع'], correct: 0 },
    { q: 'ما هو الدستور؟', options: ['القانون الأسمى للدولة', 'كتاب مدرسي', 'نشيد وطني', 'مجلة'], correct: 0 },
    { q: 'من يحق له الانتخاب في لبنان؟', options: ['كل مواطن فوق 21 سنة', 'كل مواطن فوق 18 سنة', 'الرجال فقط', 'الموظفون فقط'], correct: 0 },
    { q: 'ما هو واجب المواطن تجاه وطنه؟', options: ['الدفاع عنه واحترام القوانين', 'التهرب من الضرائب', 'مخالفة القانون', 'الهجرة'], correct: 0 },
    { q: 'ما هي الحرية الشخصية؟', options: ['حق الفرد في التصرف دون إيذاء غيره', 'فعل أي شيء', 'إيذاء الناس', 'مخالفة القانون'], correct: 0 },
    { q: 'متى تأسست الجامعة اللبنانية؟', options: ['1951', '1960', '1943', '1975'], correct: 0 },
    { q: 'ما هو الشلال الأكثر ارتفاعاً في لبنان؟', options: ['شلال جزين', 'شلال باتارا جورج', 'شلال أفقا', 'شلال نبع اللبن'], correct: 1 }, // Baatara Gorge (Three Bridges) often cited
    { q: 'ما هي العملة القديمة التي استخدمها الفينيقيون؟', options: ['شيقل', 'دراخما', 'ليرة', 'دينار'], correct: 0 },
    { q: 'من هو العالم اللبناني الذي برع في التكنولوجيا (مخترع)؟', options: ['حسن كامل الصباح', 'جبران خليل جبران', 'فيروز', 'سعيد عقل'], correct: 0 },
    { q: 'ما هي المدينة التي اقيمت فيها أول مدرسة للحقوق في العالم؟', options: ['بيروت', 'روما', 'أثينا', 'باريس'], correct: 0 },
    { q: 'ما هو اللقب الذي اطلق على لبنان في القديم؟', options: ['سويسرا الشرق', 'باريس الشرق', 'جبل النار', 'الواحة'], correct: 0 },

    // --- ADDITIONAL GENERAL KNOWLEDGE (To reach 200+) ---
    { q: 'ما هو الحيوان الذي يصوم رمضان؟', options: ['لا يوجد', 'الجمل', 'الأسد', 'النعامة'], correct: 0 },
    { q: 'من هو مكتشف البنسلين؟', options: ['ألكسندر فلمنج', 'باستور', 'كوخ', 'ابن سينا'], correct: 0 },
    { q: 'ما هي عاصمة كندا؟', options: ['تورونتو', 'فانكوفر', 'أوتاوا', 'مونتريال'], correct: 2 },
    { q: 'كم عدد قلوب دودة الأرض؟', options: ['3', '4', '5', '6'], correct: 2 },
    { q: 'ما هو العنصر الكيميائي الذي رمزه Na؟', options: ['الصوديوم', 'النيتروجين', 'النيون', 'النيكل'], correct: 0 },
    { q: 'أين يقع مقر الأمم المتحدة؟', options: ['جنيف', 'نيويورك', 'باريس', 'لندن'], correct: 1 },
    { q: 'ما هي أكبر بحيرة في العالم؟', options: ['بحيرة فيكتوريا', 'بحر قزوين', 'بحيرة سوبيريور', 'بحيرة بايكال'], correct: 1 },
    { q: 'من هو أول من رسم خريطة للعالم؟', options: ['الإدريسي', 'ابن بطوطة', 'كولومبوس', 'ماجلان'], correct: 0 },
    { q: 'ما هو الحيوان الذي لا يصدر صوتاً؟', options: ['الزرافة', 'الأرنب', 'السلحفاة', 'السمكة'], correct: 0 },
    { q: 'كم عدد عيون النحلة؟', options: ['2', '3', '4', '5'], correct: 3 },
    { q: 'ما هي المدينة التي تسمى بمدينة الضباب؟', options: ['باريس', 'لندن', 'نيويورك', 'بكين'], correct: 1 },
    { q: 'ما هو الحيوان الذي يستخرج منه المسك؟', options: ['الغزال', 'الحوت', 'الثور', 'الفيل'], correct: 0 },
    { q: 'من هو قائد المسلمين في معركة القادسية؟', options: ['خالد بن الوليد', 'سعد بن أبي وقاص', 'عمرو بن العاص', 'عمر بن الخطاب'], correct: 1 },
    { q: 'ما هي الدولة التي يمر بها خط الاستواء؟', options: ['الصومال', 'السعودية', 'مصر', 'الجزائر'], correct: 0 },
    { q: 'ما هو الاسم الكيميائي للطباشير؟', options: ['كربونات الكالسيوم', 'كلوريد الصوديوم', 'نترات الفضة', 'أكسيد الحديد'], correct: 0 },
    { q: 'كم عدد الدول العربية؟', options: ['20', '21', '22', '23'], correct: 2 },
    { q: 'ما هو أصل كلمة "أطلس"؟', options: ['روماني', 'يوناني', 'فرعوني', 'عربي'], correct: 1 },
    { q: 'ما هي عاصمة أستراليا؟', options: ['سيدني', 'ملبورن', 'كانبيرا', 'بيرث'], correct: 2 },
    { q: 'من هو مخترع المذياع (الراديو)؟', options: ['ماركوني', 'أديسون', 'بيل', 'فاراداي'], correct: 0 },
    { q: 'ما هو أسرع طائر في العالم (عند الانقضاض)؟', options: ['النسر الذهبي', 'الصقر الجوال (الشاهين)', 'السنونو', 'الطنان'], correct: 1 },
    { q: 'كم عدد أحرف اللغة الإنجليزية؟', options: ['24', '25', '26', '27'], correct: 2 },
    { q: 'ما هو الذهب الأبيض؟', options: ['القطن', 'البلاتين', 'الفضة', 'السكر'], correct: 0 },
    { q: 'أين يقع نهر التايمز؟', options: ['فرنسا', 'ألمانيا', 'بريطانيا', 'أيرلندا'], correct: 2 },
    { q: 'ما هو الحيوان الذي يمتلك أكبر دماغ؟', options: ['الفيل', 'حوت العنبر', 'الدلفين', 'الإنسان'], correct: 1 },
    { q: 'ما هي عملة روسيا؟', options: ['اليورو', 'الدولار', 'الروبل', 'الين'], correct: 2 },
    { q: 'من هو مؤلف كتاب "البخلاء"؟', options: ['الجاحظ', 'المتنبي', 'جرير', 'الفرزدق'], correct: 0 },
    { q: 'ما هو المعدن الذي يوجد في الحالة السائلة؟', options: ['الحديد', 'الزئبق', 'النحاس', 'الرصاص'], correct: 1 },
    { q: 'ما هو أطول عظم في جسم الإنسان؟', options: ['عمود فقري', 'الفخذ', 'الزند', 'الساق'], correct: 1 },
    { q: 'ما هي الدولة التي فازت بأكبر عدد من كؤوس العالم؟', options: ['ألمانيا', 'البرازيل', 'إيطاليا', 'الأرجنتين'], correct: 1 },
    { q: 'ما هو المرض الذي قضى على ثلث سكان أوروبا في العصور الوسطى؟', options: ['الجدري', 'الطاعون', 'الكوليرا', 'الإنفلونزا'], correct: 1 },
    { q: 'كم عدد الوان قوس قزح الأساسية؟', options: ['5', '6', '7', '8'], correct: 2 },
    { q: 'ما هو الاسم الآخر لمدينة القدس؟', options: ['يثرب', 'إيليا', 'الفيحاء', 'الشهباء'], correct: 1 },
    { q: 'ما هي أكبر جزيرة في العالم؟', options: ['أستراليا', 'غرينلاند', 'مدغشقر', 'بورنيو'], correct: 1 },
    { q: 'من هو أول من صعد الفضاء؟', options: ['نيل أرمسترونغ', 'يوري غاغارين', 'جون غلين', 'فالنتينا تيريشكوفا'], correct: 1 },
    { q: 'ما هي الدولة التي لا تملك جيشاً؟', options: ['سويسرا', 'كوستاريكا', 'اليابان', 'أيسلندا'], correct: 1 },
    { q: 'ما هو صوت الماء؟', options: ['حفيف', 'خرير', 'صهيل', 'صفير'], correct: 1 },
    { q: 'كم عدد السعرات الحرارية في كوب الماء؟', options: ['0', '10', '50', '100'], correct: 0 },
    { q: 'ما هو الكوكب الذي يدور حول الشمس في أطول مدة؟', options: ['زحل', 'أورانوس', 'نبتون', 'بلوتو'], correct: 2 }, // Neptune (Pluto is dwarf)
    { q: 'من هو مكتشف أمريكا؟', options: ['ماجلان', 'كولومبوس', 'فاسكو دي جاما', 'ابن ماجد'], correct: 1 },
    { q: 'ما هي عاصمة تركيا؟', options: ['إسطنبول', 'أنقرة', 'إزمير', 'أنطاليا'], correct: 1 }
];

// Combine unique questions with some repeats if needed to hit exact count or select random 100
// For this request, since I have ~98 unique above, I will just select randomly from this list to form the challenge.

document.addEventListener('DOMContentLoaded', () => {
    // Tab Switching
    const tabs = document.querySelectorAll('.tab-btn');
    const contents = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));
            tab.classList.add('active');
            const targetId = tab.getAttribute('data-tab');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // Initialize
    loadRandomEnglishContent();
    loadRandomArabicContent();
    loadRandomFrenchContent();
    startNewChallenge();
    displayHighScore();

    // Initialize Lucide
    if (window.lucide) {
        lucide.createIcons();
    }

    document.getElementById('refresh-text-btn').addEventListener('click', () => { loadRandomEnglishContent(); lucide.createIcons(); });
    document.getElementById('refresh-arabic-btn').addEventListener('click', () => { loadRandomArabicContent(); lucide.createIcons(); });
    document.getElementById('refresh-french-btn').addEventListener('click', () => { loadRandomFrenchContent(); lucide.createIcons(); });
    document.getElementById('refresh-challenge-btn').addEventListener('click', startNewChallenge);
});

// --- FRENCH LOGIC ---
let currentFrenchContent = null;

function loadRandomFrenchContent() {
    const randomIndex = Math.floor(Math.random() * frenchData.length);
    currentFrenchContent = frenchData[randomIndex];

    // Reset
    const container = document.querySelector('#french .reading-card');
    container.style.opacity = '0';
    document.getElementById('french-score-area').style.display = 'none';

    setTimeout(() => {
        document.getElementById('french-title').innerText = currentFrenchContent.title;
        document.getElementById('fr-topic-badge').innerText = currentFrenchContent.topic;
        document.getElementById('french-text').innerHTML = currentFrenchContent.text;

        // Questions
        document.getElementById('french-questions').innerHTML = currentFrenchContent.questions.map((q, i) => `
            <div class="question-item fr-lang-item" data-index="${i}" data-type="${q.type}">
                <p><strong>${i + 1}.</strong> ${q.text}</p>
                ${q.type === 'mcq' ? renderMCQ(q, i, 'fr') : `
                    <textarea class="fr-open-input" placeholder="Tapez votre réponse ici..."></textarea>
                    <div class="feedback-text" style="display:none"></div>
                `}
            </div>
        `).join('');

        // Grammar
        document.getElementById('fr-grammar-exercises').innerHTML = `
            <h4>${currentFrenchContent.grammar.title}</h4>
            ${currentFrenchContent.grammar.questions.map((q, i) => `
                <div class="question-item fr-grammar-item" data-correct="${q.correct.replace(/"/g, '&quot;')}" style="margin-bottom:0.5rem">
                    <p style="font-size:0.9rem">${q.text}</p>
                    <input type="text" class="grammar-input" style="width:100%; background:rgba(0,0,0,0.2); border:1px solid #ffffff20; color:white; padding:0.4rem; border-radius:4px; margin-top:0.2rem">
                    <div class="feedback-text" style="display:none"></div>
                </div>
            `).join('')}
        `;

        // Writing
        document.getElementById('fr-writing-prompt').innerHTML = `
            <p style="font-size:0.95rem; line-height:1.5">${currentFrenchContent.composition}</p>
            <textarea style="margin-top:0.5rem; height:150px" placeholder="Commencez à écrire..."></textarea>
        `;

        container.style.opacity = '1';
    }, 200);
}

function checkFrenchAnswers() {
    let score = 0;
    let total = 0;

    // MCQs
    document.querySelectorAll('.fr-lang-item').forEach((item, i) => {
        const type = item.getAttribute('data-type');
        const qData = currentFrenchContent.questions[i];

        if (type === 'mcq') {
            total++;
            const selected = item.querySelector(`input:checked`);
            item.querySelectorAll('label').forEach(l => l.classList.remove('correct-answer', 'incorrect-answer'));

            if (selected) {
                if (parseInt(selected.value) === qData.correct) {
                    score++;
                    selected.parentElement.classList.add('correct-answer');
                } else {
                    selected.parentElement.classList.add('incorrect-answer');
                    const inputs = item.querySelectorAll('input');
                    if (inputs[qData.correct]) inputs[qData.correct].parentElement.classList.add('correct-answer');
                }
            }
        } else {
            const feedback = item.querySelector('.feedback-text');
            feedback.style.display = 'block';
            feedback.innerHTML = `<strong>Réponse suggérée :</strong> ${qData.sample || 'Réponse libre.'}`;
            feedback.classList.add('success');
        }
    });

    // Grammar
    const grammarItems = document.querySelectorAll('.fr-grammar-item');
    grammarItems.forEach(item => {
        total++;
        const input = item.querySelector('input');
        const feedback = item.querySelector('.feedback-text');
        const expected = item.getAttribute('data-correct');

        feedback.style.display = 'block';
        if (input.value.trim().toLowerCase() === expected.toLowerCase()) {
            score++;
            input.style.borderColor = '#4ade80';
            feedback.innerText = 'Correct !';
            feedback.className = 'feedback-text success';
        } else {
            input.style.borderColor = '#f87171';
            feedback.innerText = `Correct : ${expected}`;
            feedback.className = 'feedback-text error';
        }
    });

    const finalScore = total === 0 ? 0 : Math.round((score / total) * 100);
    document.getElementById('french-score-val').innerText = finalScore;
    document.getElementById('french-score-area').style.display = 'block';
}

// --- ENGLISH LOGIC ---
let currentEnglishContent = null;

function loadRandomEnglishContent() {
    const randomIndex = Math.floor(Math.random() * englishData.length);
    currentEnglishContent = englishData[randomIndex];

    // Reset inputs and grading
    const container = document.querySelector('#english .reading-card');
    container.style.opacity = '0';
    document.getElementById('english-score-area').style.display = 'none';

    setTimeout(() => {
        document.getElementById('english-title').innerText = currentEnglishContent.title;
        document.getElementById('topic-badge').innerText = currentEnglishContent.topic;
        document.getElementById('english-text').innerHTML = currentEnglishContent.text;

        // MCQs + Open
        document.getElementById('english-questions').innerHTML = currentEnglishContent.questions.map((q, i) => `
            <div class="question-item" data-index="${i}" data-type="${q.type}">
                <p><strong>${i + 1}.</strong> ${q.text}</p>
                ${q.type === 'mcq' ? renderMCQ(q, i, 'en') : `<textarea class="en-open-input" placeholder="Type your answer here..."></textarea><div class="feedback-text" style="display:none"></div>`}
            </div>
        `).join('');

        // Grammar
        document.getElementById('grammar-exercises').innerHTML = `
            <h4>${currentEnglishContent.grammar.title}</h4>
            ${currentEnglishContent.grammar.questions.map((q, i) => `
                <div class="question-item grammar-item" data-correct="${q.correct.replace(/"/g, '&quot;')}" style="margin-bottom:0.5rem">
                    <p style="font-size:0.9rem">${q.text}</p>
                    <input type="text" class="grammar-input" style="width:100%; background:rgba(0,0,0,0.2); border:1px solid #ffffff20; color:white; padding:0.4rem; border-radius:4px; margin-top:0.2rem">
                    <div class="feedback-text" style="display:none"></div>
                </div>
            `).join('')}
        `;

        document.getElementById('writing-prompt').innerHTML = `
            <p style="font-size:0.95rem; line-height:1.5">${currentEnglishContent.composition}</p>
            <textarea style="margin-top:0.5rem; height:150px" placeholder="Start writing..."></textarea>
        `;

        container.style.opacity = '1';
    }, 200);
}

function checkEnglishAnswers() {
    let score = 0;
    let total = 0;

    // Check MCQs
    currentEnglishContent.questions.forEach((q, i) => {
        if (q.type === 'mcq') {
            total++;
            const selected = document.querySelector(`input[name="en_q${i}"]:checked`);
            const container = document.querySelector(`.question-item[data-index="${i}"]`);

            // Clear previous styles
            container.querySelectorAll('label').forEach(l => l.classList.remove('correct-answer', 'incorrect-answer'));

            if (selected) {
                const val = parseInt(selected.value);
                if (val === q.correct) {
                    score++;
                    selected.parentElement.classList.add('correct-answer');
                } else {
                    selected.parentElement.classList.add('incorrect-answer');
                    // Show correct
                    const correctInput = document.querySelector(`input[name="en_q${i}"][value="${q.correct}"]`);
                    if (correctInput) correctInput.parentElement.classList.add('correct-answer');
                }
            }
        } else {
            // Open ended - just show sample answer
            const textArea = document.querySelector(`.question-item[data-index="${i}"] textarea`);
            const feedback = document.querySelector(`.question-item[data-index="${i}"] .feedback-text`);
            feedback.style.display = 'block';
            feedback.innerHTML = `<strong>Sample Answer:</strong> ${q.sample || 'Answers vary.'}`;
            feedback.classList.add('success');
        }
    });

    // Check Grammar (Simple string match)
    const grammarItems = document.querySelectorAll('.grammar-item');
    grammarItems.forEach(item => {
        total++;
        const input = item.querySelector('input');
        const feedback = item.querySelector('.feedback-text');
        const expected = item.getAttribute('data-correct');

        feedback.style.display = 'block';
        if (input.value.trim().toLowerCase() === expected.toLowerCase()) {
            score++;
            input.style.borderColor = '#4ade80';
            feedback.innerText = 'Correct!';
            feedback.className = 'feedback-text success';
        } else {
            input.style.borderColor = '#f87171';
            feedback.innerText = `Correct: ${expected}`;
            feedback.className = 'feedback-text error';
        }
    });

    const finalScore = Math.round((score / total) * 100);
    document.getElementById('english-score-val').innerText = finalScore;
    document.getElementById('english-score-area').style.display = 'block';
}


// --- ARABIC LOGIC ---
// --- ARABIC LOGIC ---
let currentArabicContent = null;

function loadRandomArabicContent() {
    const randomIndex = Math.floor(Math.random() * arabicData.texts.length);
    currentArabicContent = arabicData.texts[randomIndex];
    const social = arabicData.socialStudies;

    // Fade effect
    const container = document.querySelector('#arabic .reading-card');
    container.style.opacity = '0';
    document.getElementById('arabic-score-area').style.display = 'none';

    setTimeout(() => {
        document.getElementById('arabic-title').innerText = currentArabicContent.title;
        document.querySelector('#arabic .badge').innerText = currentArabicContent.topic;
        document.getElementById('arabic-text').innerHTML = currentArabicContent.text;

        // Arabic Language Questions
        document.getElementById('arabic-questions').innerHTML = currentArabicContent.questions.map((q, i) => `
            <div class="question-item ar-lang-item" data-index="${i}" data-type="${q.type}">
                <p><strong>${i + 1}.</strong> ${q.text}</p>
                ${q.type === 'mcq' ? renderMCQ(q, i, 'ar') : `
                    <textarea class="ar-open-input" placeholder="أدخل إجابتك هنا..."></textarea>
                    <div class="feedback-text" style="display:none"></div>
                `}
            </div>
        `).join('');

        document.getElementById('arabic-composition').innerHTML = `
            <p style="margin-bottom:0.5rem; line-height:1.6">${currentArabicContent.composition}</p>
            <textarea style="height:150px" placeholder="ابدأ الكتابة..."></textarea>
        `;

        // Social Studies (Static for now, but re-rendered)
        renderList('history-questions', social.history, 'hist');
        renderList('geography-questions', social.geography, 'geo');
        renderList('civics-questions', social.civics, 'civ');

        container.style.opacity = '1';
    }, 200);
}

function renderList(elementId, items, prefix) {
    document.getElementById(elementId).innerHTML = items.map((item, i) => `
        <div class="question-item social-item" data-type="mcq" data-correct="${item.correct}">
            <p style="margin-bottom:0.4rem; font-size:0.95rem">❓ ${item.q}</p>
            <div class="mcq-options">
                ${item.options.map((opt, optIndex) => `
                    <div style="margin-bottom:0.3rem">
                        <label>
                            <input type="radio" name="${prefix}_q${i}" value="${optIndex}"> ${opt}
                        </label>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');
}

function checkArabicAnswers() {
    let score = 0;
    let total = 0;

    // Check Language MCQs
    document.querySelectorAll('.ar-lang-item').forEach((item, i) => {
        const type = item.getAttribute('data-type');
        const qData = currentArabicContent.questions[i];

        if (type === 'mcq') {
            total++;
            const selected = item.querySelector(`input:checked`);
            if (selected) {
                if (parseInt(selected.value) === qData.correct) {
                    score++;
                    selected.parentElement.classList.add('correct-answer');
                } else {
                    selected.parentElement.classList.add('incorrect-answer');
                }
            }
        } else {
            // Open ended
            const feedback = item.querySelector('.feedback-text');
            feedback.style.display = 'block';
            feedback.innerHTML = `<strong>جواب مقترح:</strong> ${qData.sample || 'إجابة مفتوحة.'}`;
            feedback.classList.add('success');
        }
    });

    // Check Social Studies
    document.querySelectorAll('.social-item').forEach(item => {
        total++;
        const correctVal = parseInt(item.getAttribute('data-correct'));
        const selected = item.querySelector('input:checked');

        // Highlight logic
        item.querySelectorAll('label').forEach(l => l.classList.remove('correct-answer', 'incorrect-answer'));

        if (selected) {
            const val = parseInt(selected.value);
            if (val === correctVal) {
                score++;
                selected.parentElement.classList.add('correct-answer');
            } else {
                selected.parentElement.classList.add('incorrect-answer');
                // Show true correct
                const inputs = item.querySelectorAll('input');
                if (inputs[correctVal]) inputs[correctVal].parentElement.classList.add('correct-answer');
            }
        }
    });

    const finalScore = total === 0 ? 0 : Math.round((score / total) * 100);
    document.getElementById('arabic-score-val').innerText = finalScore;
    document.getElementById('arabic-score-area').style.display = 'block';
}


// --- 100 CHALLENGE LOGIC ---
// Track previously shown questions to ensure fresh validation
let lastShownIndices = new Set();

function startNewChallenge() {
    // 1. Identify available indices (those NOT in lastShownIndices)
    const availableIndices = [];
    const excludedIndices = [];

    challengeQuestionBank.forEach((_, index) => {
        if (lastShownIndices.has(index)) {
            excludedIndices.push(index);
        } else {
            availableIndices.push(index);
        }
    });

    // 2. Shuffle available logic
    const shuffledAvailable = availableIndices.sort(() => 0.5 - Math.random());

    // 3. Selection
    let selectedIndices = [];

    if (shuffledAvailable.length >= 100) {
        // Perfect case: We have enough fresh questions
        selectedIndices = shuffledAvailable.slice(0, 100);
    } else {
        // Fallback: Use all available, then fill from excluded (should rarely happen now with 200+ Qs)
        selectedIndices = [...shuffledAvailable];
        const shuffledExcluded = excludedIndices.sort(() => 0.5 - Math.random());
        const needed = 100 - selectedIndices.length;
        selectedIndices = selectedIndices.concat(shuffledExcluded.slice(0, needed));
    }

    // 4. Update History
    lastShownIndices = new Set(selectedIndices);

    // 5. Map to Objects
    const selectedQuestions = selectedIndices.map(index => challengeQuestionBank[index]);

    renderChallenge(selectedQuestions);

    // Hide score
    document.getElementById('challenge-score').style.display = 'none';

    // Scroll to top of challenge container
    const container = document.getElementById('challenge-container');
    if (container) container.scrollTop = 0;
}

function renderChallenge(questions) {
    const container = document.getElementById('challenge-container');
    container.innerHTML = `<div class="challenge-grid">
        ${questions.map((q, i) => `
            <div class="glass-card question-item challenge-item" data-correct="${q.correct}" style="padding:1rem; border:1px solid rgba(255,255,255,0.05)">
                <p style="font-weight:600; margin-bottom:0.5rem; color:#fff">${i + 1}. ${q.q}</p>
                <div class="mcq-options">
                    ${q.options.map((opt, optIdx) => `
                        <div style="margin-bottom:0.2rem">
                            <label style="font-size:0.9rem">
                                <input type="radio" name="ch_q${i}" value="${optIdx}"> ${opt}
                            </label>
                        </div>
                    `).join('')}
                </div>
            </div>
        `).join('')}
    </div>`;
}

function checkChallengeAnswers() {
    let score = 0;
    const items = document.querySelectorAll('.challenge-item');

    items.forEach((item, i) => {
        const correct = parseInt(item.getAttribute('data-correct'));
        const selected = item.querySelector('input:checked');

        item.querySelectorAll('label').forEach(l => l.classList.remove('correct-answer', 'incorrect-answer'));

        if (selected) {
            if (parseInt(selected.value) === correct) {
                score++;
                selected.parentElement.classList.add('correct-answer');
            } else {
                selected.parentElement.classList.add('incorrect-answer');
                // Show correct
                const inputs = item.querySelectorAll('input');
                if (inputs[correct]) inputs[correct].parentElement.classList.add('correct-answer');
            }
        }
    });

    const display = document.getElementById('challenge-score');
    display.style.display = 'block';
    display.innerHTML = `Your Score: ${score} / 100`;

    // Save High Score
    const currentHigh = localStorage.getItem('grade9_highscore') || 0;
    if (score > currentHigh) {
        localStorage.setItem('grade9_highscore', score);
        display.innerHTML += ` <span style="color:var(--primary-color)">- New High Score!</span>`;
        displayHighScore();
    }

    if (score >= 90) display.style.color = '#4ade80';
    else if (score >= 50) display.style.color = '#facc15';
    else display.style.color = '#f87171';

    // Scroll to result
    display.scrollIntoView({ behavior: 'smooth' });
}

function displayHighScore() {
    const high = localStorage.getItem('grade9_highscore') || 0;
    const challengeHeader = document.querySelector('#challenge h2');
    if (challengeHeader) {
        let scoreEl = document.getElementById('high-score-display');
        if (!scoreEl) {
            scoreEl = document.createElement('div');
            scoreEl.id = 'high-score-display';
            scoreEl.style.fontSize = '1.2rem';
            scoreEl.style.color = 'var(--secondary-color)';
            scoreEl.style.marginTop = '0.5rem';
            challengeHeader.after(scoreEl);
        }
        scoreEl.innerHTML = `<i data-lucide="award" class="inline w-5 h-5 mr-1"></i> High Score: ${high} / 100`;
        if (window.lucide) lucide.createIcons();
    }
}

// Helper
function renderMCQ(q, qIndex, prefix) {
    return `
        <div class="mcq-options">
            ${q.options.map((opt, i) => `
                <div style="margin-bottom:0.3rem">
                    <label>
                        <input type="radio" name="${prefix}_q${qIndex}" value="${i}"> ${opt}
                    </label>
                </div>
            `).join('')}
        </div>
    `;
}
