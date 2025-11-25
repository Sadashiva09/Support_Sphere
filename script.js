const GEMINI_API_KEY = 'paste yor api key here';

// Data Storage (Local Storage)
const Storage = {
    save: (key, data) => {
        try {
            localStorage.setItem(key, JSON.stringify(data));
        } catch (e) {
            console.error('Error saving to localStorage:', e);
        }
    },
    load: (key, defaultValue = null) => {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (e) {
            console.error('Error loading from localStorage:', e);
            return defaultValue;
        }
    }
};

// Initialize App Data
const AppData = {
    moods: Storage.load('moods', []),
    selectedTags: Storage.load('selectedTags', []),
    connections: Storage.load('connections', []),
    posts: Storage.load('posts', [
        {
            id: 1,
            type: 'support',
            content: 'Feeling overwhelmed with finals. Anyone else?',
            author: 'Student A',
            timestamp: new Date().toISOString(),
            reactions: 5
        },
        {
            id: 2,
            type: 'study',
            content: 'Looking for a study group for CS101. Anyone interested?',
            author: 'Student B',
            timestamp: new Date().toISOString(),
            reactions: 3
        },
        {
            id: 3,
            type: 'social',
            content: 'Just joined the Art Club! So excited to meet everyone!',
            author: 'Student C',
            timestamp: new Date().toISOString(),
            reactions: 8
        }
    ]),
    streakData: Storage.load('streakData', { currentStreak: 0, lastCheckInDate: null, longestStreak: 0 })
};

// Resources Data
const ResourcesData = [
    {
        id: 1,
        title: 'Counseling Services',
        description: 'Professional mental health support available 24/7',
        icon: '💬',
        category: 'wellness',
        link: 'counselling.html'
    },
    {
        id: 2,
        title: 'Academic Tutoring',
        description: 'Get help with your coursework from peer tutors',
        icon: '📖',
        category: 'academic',
        link: 'academic.html'
    },
    {
        id: 3,
        title: 'Study Groups',
        description: 'Join or create study groups for any subject',
        icon: '👥',
        category: 'academic',
        link: 'study.html'
    },
    {
        id: 4,
        title: 'Campus Events',
        description: 'Discover upcoming events and activities',
        icon: '🎉',
        category: 'social',
        link: 'events.html'
    },
    {
        id: 5,
        title: 'Career Services',
        description: 'Get help with resumes, interviews, and career planning',
        icon: '💼',
        category: 'career',
        link: 'carrer.html'
    },
    {
        id: 6,
        title: 'Health & Wellness',
        description: 'Resources for physical and mental well-being',
        icon: '🏥',
        category: 'wellness',
        link: 'health.html'
    }
];


// Chatbot Responses
const ChatbotResponses = {
    greetings: ['Hi there!', 'Hello!', 'Hey! How can I help?'],
    study: [
        'Check out the study groups section! You can find peers studying the same subjects.',
        'I recommend joining a study group or connecting with a tutor through Academic Services.',
        'Try the "Find My Tribe" feature to match with students in your courses!'
    ],
    counseling: [
        'Counseling services are available 24/7. You can find more info in the Resources section.',
        'Your mental health matters! Check out the Wellness resources or reach out to Counseling Services.',
        'Remember, it\'s okay to ask for help. The Counseling Services team is here for you.'
    ],
    isolation: [
        'You\'re not alone! Try joining a club or connecting with peers on the Student Wall.',
        'Check out campus events or use "Find My Tribe" to meet like-minded students.',
        'The Peer Connection Board is a great place to start conversations with other students.'
    ],
    course: [
        'For course questions, try connecting with peers in your class or reach out to Academic Tutoring.',
        'Check if there\'s a study group for your course, or post a question on the Student Wall!',
        'Academic Services can help with course-related questions. You can also find peer tutors.'
    ],
    default: [
        'That\'s a great question! Let me help you find the right resource.',
        'I\'m here to help! Check out the different sections to find what you need.',
        'Try exploring the Resources section or use the search feature to find specific help.'
    ]
};

// Mood Messages
const MoodMessages = {
    happy: "That's wonderful! Keep that positive energy going! 🌟",
    sad: "I'm sorry you're feeling this way. Remember, you're not alone, and support is available. 💙",
    stressed: "Stress is tough, but you've got this! Take a deep breath and let's find some support. 🧘",
    confused: "Confusion is part of learning! Let's find some clarity together. 💡",
    excited: "That's amazing! Channel that excitement into your goals! 🚀",
    anxious: "Anxiety can be overwhelming. Take it one step at a time, and remember support is here. 🌸",
    calm: "That's a great state to be in! Use this calm energy to focus and grow. ☮️",
    motivated: "Love that motivation! You're going to achieve great things! 💪"
};

// Mood-Specific Suggestions with Detail Info
const MoodSuggestions = {
    happy: [
        { 
            icon: '🎉', 
            title: 'Share Your Joy', 
            description: 'Spread positivity on the Student Wall',
            detail: {
                heading: 'Share Your Joy with Others',
                content: 'Sharing your positive moments can inspire others and create a ripple effect of happiness. When you share your joy on the Student Wall, you\'re not just celebrating your own success—you\'re lighting up someone else\'s day too!',
                tips: [
                    'Post about something that made you smile today',
                    'Share a small win or achievement',
                    'Encourage others with positive messages',
                    'Celebrate milestones with your community'
                ],
                benefits: 'Spreading positivity helps create a supportive campus environment where everyone feels valued and encouraged.'
            }
        },
        { 
            icon: '👥', 
            title: 'Join Social Events', 
            description: 'Connect with others who are thriving',
            detail: {
                heading: 'Join Social Events & Connect',
                content: 'Social events are a great way to meet like-minded people, build friendships, and create lasting memories. When you\'re feeling happy, it\'s the perfect time to expand your social circle!',
                tips: [
                    'Check out upcoming campus events',
                    'Join clubs that match your interests',
                'Attend social mixers and gatherings',
                    'Volunteer for community activities'
                ],
                benefits: 'Building social connections improves your well-being and creates a support network for when you need it.'
            }
        },
        { 
            icon: '💪', 
            title: 'Help Others', 
            description: 'Offer support to peers who need it',
            detail: {
                heading: 'Help Others & Make a Difference',
                content: 'When you\'re in a good place, you have the energy to help others. Offering support to peers creates a cycle of kindness and strengthens the campus community.',
                tips: [
                    'Offer to help with studies or projects',
                    'Share resources and knowledge',
                    'Listen to someone who needs to talk',
                    'Volunteer your time for good causes'
                ],
                benefits: 'Helping others boosts your own happiness and creates meaningful connections.'
            }
        },
        { 
            icon: '📚', 
            title: 'Set New Goals', 
            description: 'Channel this energy into achievements',
            detail: {
                heading: 'Set New Goals & Achieve More',
                content: 'Positive energy is powerful fuel for achievement! Use this happy momentum to set and pursue new goals that excite you.',
                tips: [
                    'Write down specific, achievable goals',
                    'Break big goals into smaller steps',
                    'Set deadlines and track progress',
                    'Celebrate milestones along the way'
                ],
                benefits: 'Goal-setting gives you direction and purpose, turning positive energy into tangible achievements.'
            }
        }
    ],
    sad: [
        { 
            icon: '💙', 
            title: 'Talk to a Counselor', 
            description: 'Professional support is available',
            detail: {
                heading: 'Professional Counseling Support',
                content: 'Talking to a counselor provides a safe, confidential space to explore your feelings and develop coping strategies. Professional support can help you navigate difficult emotions and find your way forward.',
                tips: [
                    'Schedule an appointment with campus counseling',
                    'Use the 24/7 crisis support line if needed',
                    'Be honest about how you\'re feeling',
                    'Give yourself time to build trust with your counselor'
                ],
                benefits: 'Professional support helps you understand your emotions and develop healthy coping mechanisms.'
            }
        },
        { 
            icon: '🤗', 
            title: 'Connect with Peers', 
            description: 'Find others who understand',
            detail: {
                heading: 'Connect with Understanding Peers',
                content: 'You\'re not alone in feeling this way. Connecting with peers who understand can provide comfort, validation, and a sense of belonging.',
                tips: [
                    'Join support groups on campus',
                    'Reach out to friends you trust',
                    'Post on the Student Wall for connection',
                    'Attend peer support meetings'
                ],
                benefits: 'Peer connections reduce feelings of isolation and provide emotional support.'
            }
        },
        { 
            icon: '📖', 
            title: 'Wellness Resources', 
            description: 'Explore self-care options',
            detail: {
                heading: 'Wellness Resources & Self-Care',
                content: 'Self-care is essential, especially when you\'re feeling down. Explore wellness resources that can help you feel better and take care of yourself.',
                tips: [
                    'Try mindfulness and meditation exercises',
                    'Explore self-help resources in the library',
                    'Attend wellness workshops',
                    'Practice daily self-care routines'
                ],
                benefits: 'Self-care helps you recharge and build resilience during difficult times.'
            }
        },
        { 
            icon: '🎨', 
            title: 'Creative Outlets', 
            description: 'Express yourself through art',
            detail: {
                heading: 'Creative Expression & Art Therapy',
                content: 'Creative activities can be therapeutic and help you process emotions. Expressing yourself through art, music, writing, or other creative outlets can be healing.',
                tips: [
                    'Try drawing, painting, or sketching',
                    'Write in a journal or create poetry',
                    'Play music or listen to calming songs',
                    'Join creative workshops or clubs'
                ],
                benefits: 'Creative expression provides an outlet for emotions and can be deeply therapeutic.'
            }
        }
    ],
    stressed: [
        { 
            icon: '🧘', 
            title: 'Mindfulness Exercises', 
            description: 'Try breathing and relaxation techniques',
            detail: {
                heading: 'Mindfulness & Relaxation Techniques',
                content: 'Mindfulness exercises can help reduce stress by bringing your attention to the present moment. These techniques are proven to lower cortisol levels and promote calm.',
                tips: [
                    'Practice deep breathing: Inhale for 4 counts, hold for 4, exhale for 4',
                    'Try the 5-4-3-2-1 grounding technique',
                    'Use guided meditation apps',
                    'Take mindful walks in nature'
                ],
                benefits: 'Regular mindfulness practice reduces stress, improves focus, and enhances overall well-being.'
            }
        },
        { 
            icon: '📅', 
            title: 'Time Management Help', 
            description: 'Get tips for organizing your schedule',
            detail: {
                heading: 'Time Management Strategies',
                content: 'Effective time management can significantly reduce stress by helping you feel more in control of your schedule and responsibilities.',
                tips: [
                    'Use a planner or digital calendar',
                    'Break tasks into smaller, manageable chunks',
                    'Prioritize tasks using the Eisenhower Matrix',
                    'Set realistic deadlines and avoid overcommitting'
                ],
                benefits: 'Better time management reduces overwhelm and creates space for rest and self-care.'
            }
        },
        { 
            icon: '💬', 
            title: 'Stress Support Group', 
            description: 'Connect with others managing stress',
            detail: {
                heading: 'Join a Stress Support Group',
                content: 'Connecting with others who understand stress can provide validation, coping strategies, and a sense of community.',
                tips: [
                    'Attend campus stress management workshops',
                    'Join peer support groups',
                    'Share experiences on the Student Wall',
                    'Connect with others facing similar challenges'
                ],
                benefits: 'Support groups reduce isolation and provide practical strategies for managing stress.'
            }
        },
        { 
            icon: '🏃', 
            title: 'Physical Activity', 
            description: 'Find exercise and movement options',
            detail: {
                heading: 'Physical Activity for Stress Relief',
                content: 'Exercise releases endorphins, natural mood lifters that can help reduce stress and anxiety. Even moderate activity can make a big difference.',
                tips: [
                    'Take a 20-minute walk daily',
                    'Try yoga or stretching',
                    'Join a sports club or fitness class',
                    'Dance to your favorite music'
                ],
                benefits: 'Regular physical activity reduces stress hormones and improves mental health.'
            }
        }
    ],
    confused: [
        { 
            icon: '💡', 
            title: 'Academic Tutoring', 
            description: 'Get help understanding your coursework',
            detail: {
                heading: 'Academic Tutoring Services',
                content: 'Tutoring provides personalized help to clarify concepts, improve understanding, and boost your confidence in challenging subjects.',
                tips: [
                    'Schedule regular tutoring sessions',
                    'Come prepared with specific questions',
                    'Review material before sessions',
                    'Practice problems between sessions'
                ],
                benefits: 'Tutoring helps you understand difficult concepts and improves academic performance.'
            }
        },
        { 
            icon: '👥', 
            title: 'Study Groups', 
            description: 'Learn together with peers',
            detail: {
                heading: 'Join or Create Study Groups',
                content: 'Study groups allow you to learn from peers, share different perspectives, and clarify concepts through discussion and collaboration.',
                tips: [
                    'Find peers in your classes',
                    'Set regular meeting times',
                    'Divide topics among members',
                    'Quiz each other and explain concepts'
                ],
                benefits: 'Study groups enhance learning through collaboration and peer teaching.'
            }
        },
        { 
            icon: '❓', 
            title: 'Ask Questions', 
            description: 'Post on the Student Wall',
            detail: {
                heading: 'Ask Questions & Get Answers',
                content: 'Don\'t hesitate to ask questions! The Student Wall is a safe space to seek help, and many students are happy to share their knowledge.',
                tips: [
                    'Post specific questions on the Student Wall',
                    'Attend office hours with professors',
                    'Ask questions during class',
                    'Use online forums and discussion boards'
                ],
                benefits: 'Asking questions helps clarify confusion and deepens understanding.'
            }
        },
        { 
            icon: '📚', 
            title: 'Learning Resources', 
            description: 'Access helpful guides and materials',
            detail: {
                heading: 'Access Learning Resources',
                content: 'Campus libraries and online resources offer a wealth of materials to help you understand complex topics and succeed academically.',
                tips: [
                    'Visit the campus library for study guides',
                    'Access online databases and e-books',
                    'Use Khan Academy or similar platforms',
                    'Watch educational videos on YouTube'
                ],
                benefits: 'Learning resources provide alternative explanations and practice materials.'
            }
        }
    ],
    excited: [
        { 
            icon: '🚀', 
            title: 'Set Big Goals', 
            description: 'Plan your next big achievement',
            detail: {
                heading: 'Set Ambitious Goals',
                content: 'Channel your excitement into setting meaningful goals that inspire you. Big goals give you direction and something exciting to work toward!',
                tips: [
                    'Write down your big dreams and goals',
                    'Break them into smaller milestones',
                    'Create an action plan with deadlines',
                    'Visualize your success regularly'
                ],
                benefits: 'Setting goals gives your excitement purpose and creates a roadmap for achievement.'
            }
        },
        { 
            icon: '🎯', 
            title: 'Join Activities', 
            description: 'Get involved in campus life',
            detail: {
                heading: 'Get Involved in Campus Activities',
                content: 'Your excitement is perfect energy for getting involved! Join clubs, events, and activities that match your interests and passions.',
                tips: [
                    'Browse the campus activities calendar',
                    'Attend club fairs and information sessions',
                    'Try out different activities to find your fit',
                    'Volunteer for events and causes you care about'
                ],
                benefits: 'Campus involvement builds connections, skills, and memorable experiences.'
            }
        },
        { 
            icon: '🌟', 
            title: 'Share Your Energy', 
            description: 'Inspire others with your enthusiasm',
            detail: {
                heading: 'Share Your Positive Energy',
                content: 'Your excitement is contagious! Sharing your enthusiasm can inspire others and create a positive ripple effect across campus.',
                tips: [
                    'Post about your excitement on the Student Wall',
                    'Encourage others in their goals',
                    'Lead with enthusiasm in group projects',
                    'Celebrate others\' achievements'
                ],
                benefits: 'Sharing positive energy creates a supportive, uplifting campus community.'
            }
        },
        { 
            icon: '💼', 
            title: 'Explore Opportunities', 
            description: 'Discover new possibilities',
            detail: {
                heading: 'Explore New Opportunities',
                content: 'When you\'re excited, you\'re open to new experiences! Explore internships, research opportunities, study abroad, and other exciting possibilities.',
                tips: [
                    'Visit the career services office',
                    'Research internship opportunities',
                    'Explore study abroad programs',
                    'Attend networking events and career fairs'
                ],
                benefits: 'Exploring opportunities opens doors to new experiences and future possibilities.'
            }
        }
    ],
    anxious: [
        { 
            icon: '🌸', 
            title: 'Calming Techniques', 
            description: 'Learn anxiety management strategies',
            detail: {
                heading: 'Calming Techniques for Anxiety',
                content: 'Anxiety can feel overwhelming, but there are proven techniques to help you calm down and regain control. Practice these regularly for best results.',
                tips: [
                    'Practice box breathing: 4-4-4-4 pattern',
                    'Use progressive muscle relaxation',
                    'Try the 5-4-3-2-1 sensory grounding technique',
                    'Practice visualization and guided imagery'
                ],
                benefits: 'Calming techniques activate your parasympathetic nervous system, reducing anxiety symptoms.'
            }
        },
        { 
            icon: '💙', 
            title: 'Support Groups', 
            description: 'Connect with others who understand',
            detail: {
                heading: 'Anxiety Support Groups',
                content: 'You\'re not alone in experiencing anxiety. Support groups provide a safe space to share experiences and learn coping strategies from others.',
                tips: [
                    'Join campus anxiety support groups',
                    'Attend mental health workshops',
                    'Connect with peers on the Student Wall',
                    'Participate in group therapy sessions'
                ],
                benefits: 'Support groups reduce isolation and provide practical anxiety management tools.'
            }
        },
        { 
            icon: '🕐', 
            title: 'Crisis Support', 
            description: '24/7 help when you need it',
            detail: {
                heading: '24/7 Crisis Support Available',
                content: 'If you\'re experiencing a mental health crisis, immediate help is available. You don\'t have to face it alone.',
                tips: [
                    'Call the campus crisis hotline',
                    'Text a crisis support line',
                    'Visit the counseling center during emergencies',
                    'Reach out to trusted friends or family'
                ],
                benefits: 'Crisis support provides immediate help when you need it most.'
            }
        },
        { 
            icon: '🧘', 
            title: 'Mindfulness Practice', 
            description: 'Grounding exercises and meditation',
            detail: {
                heading: 'Mindfulness & Grounding Practices',
                content: 'Mindfulness helps you stay present and reduces anxious thoughts about the future. Regular practice builds resilience to anxiety.',
                tips: [
                    'Start with 5-minute daily meditations',
                    'Practice body scan exercises',
                    'Use mindfulness apps like Headspace or Calm',
                    'Try walking meditation'
                ],
                benefits: 'Mindfulness reduces anxiety by training your mind to stay present and observe thoughts without judgment.'
            }
        }
    ],
    calm: [
        { 
            icon: '☮️', 
            title: 'Maintain Balance', 
            description: 'Keep this peaceful state going',
            detail: {
                heading: 'Maintain Your Calm Balance',
                content: 'This peaceful state is valuable! Learn strategies to maintain your calm and create a balanced lifestyle that supports your well-being.',
                tips: [
                    'Establish a consistent daily routine',
                    'Practice regular self-care activities',
                    'Set healthy boundaries',
                    'Engage in activities that bring you peace'
                ],
                benefits: 'Maintaining balance helps you stay calm and handle stress more effectively.'
            }
        },
        { 
            icon: '📖', 
            title: 'Deep Focus Time', 
            description: 'Use this energy for studying',
            detail: {
                heading: 'Deep Focus & Productive Study Time',
                content: 'Calm energy is perfect for deep, focused work. Use this peaceful state to tackle challenging academic tasks with clarity.',
                tips: [
                    'Create a distraction-free study space',
                    'Use the Pomodoro technique',
                    'Focus on one task at a time',
                    'Take mindful breaks to maintain focus'
                ],
                benefits: 'Deep focus improves learning efficiency and academic performance.'
            }
        },
        { 
            icon: '🎨', 
            title: 'Creative Projects', 
            description: 'Channel calm into creation',
            detail: {
                heading: 'Creative Expression & Projects',
                content: 'Calm energy is ideal for creative work. Channel your peaceful state into artistic expression and creative projects.',
                tips: [
                    'Start a creative project you\'ve been wanting to do',
                    'Join art or creative writing clubs',
                    'Set aside regular time for creative activities',
                    'Share your creations with others'
                ],
                benefits: 'Creative expression enhances well-being and provides a meaningful outlet for your calm energy.'
            }
        },
        { 
            icon: '🌱', 
            title: 'Personal Growth', 
            description: 'Explore self-improvement resources',
            detail: {
                heading: 'Personal Growth & Development',
                content: 'Use this calm state to focus on personal growth. Explore resources and opportunities for self-improvement and development.',
                tips: [
                    'Read personal development books',
                    'Attend workshops and seminars',
                    'Set personal growth goals',
                    'Reflect on your values and aspirations'
                ],
                benefits: 'Personal growth enhances self-awareness and helps you become the best version of yourself.'
            }
        }
    ],
    motivated: [
        { 
            icon: '🎯', 
            title: 'Achieve Goals', 
            description: 'Plan and track your progress',
            detail: {
                heading: 'Achieve Your Goals',
                content: 'Your motivation is powerful fuel! Use it to set clear goals, create action plans, and track your progress toward achievement.',
                tips: [
                    'Write down specific, measurable goals',
                    'Break goals into actionable steps',
                    'Track progress regularly',
                    'Celebrate milestones along the way'
                ],
                benefits: 'Goal achievement builds confidence and creates momentum for future success.'
            }
        },
        { 
            icon: '👥', 
            title: 'Find Accountability', 
            description: 'Connect with goal-oriented peers',
            detail: {
                heading: 'Build Accountability Partnerships',
                content: 'Accountability partners help you stay committed to your goals. Connect with goal-oriented peers who can support and challenge you.',
                tips: [
                    'Find a study or goal accountability partner',
                    'Join goal-setting groups',
                    'Share your goals with trusted friends',
                    'Check in regularly on progress'
                ],
                benefits: 'Accountability increases goal achievement rates and provides support.'
            }
        },
        { 
            icon: '📚', 
            title: 'Skill Building', 
            description: 'Learn something new today',
            detail: {
                heading: 'Build New Skills',
                content: 'Motivation is perfect for learning! Use this energy to acquire new skills that will benefit your academic and personal growth.',
                tips: [
                    'Identify skills you want to develop',
                    'Take online courses or workshops',
                    'Practice regularly to build mastery',
                    'Apply new skills in real projects'
                ],
                benefits: 'Skill building enhances your capabilities and opens new opportunities.'
            }
        },
        { 
            icon: '💪', 
            title: 'Challenge Yourself', 
            description: 'Take on new opportunities',
            detail: {
                heading: 'Embrace Challenges',
                content: 'Your motivation gives you the courage to take on challenges! Step outside your comfort zone and embrace opportunities for growth.',
                tips: [
                    'Take on projects that stretch your abilities',
                    'Volunteer for leadership roles',
                    'Try activities outside your comfort zone',
                    'View challenges as growth opportunities'
                ],
                benefits: 'Challenges build resilience, confidence, and new capabilities.'
            }
        }
    ]
};

// Mood Emojis
const MoodEmojis = {
    happy: '😊',
    sad: '😢',
    stressed: '😰',
    confused: '😕',
    excited: '🤩',
    anxious: '😟',
    calm: '😌',
    motivated: '💪'
};

// Mood Titles
const MoodTitles = {
    happy: 'Feeling Happy!',
    sad: 'Feeling Sad',
    stressed: 'Feeling Stressed',
    confused: 'Feeling Confused',
    excited: 'Feeling Excited!',
    anxious: 'Feeling Anxious',
    calm: 'Feeling Calm',
    motivated: 'Feeling Motivated!'
};

// Streak Management Functions
function calculateStreak() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const lastCheckIn = AppData.streakData.lastCheckInDate 
        ? new Date(AppData.streakData.lastCheckInDate)
        : null;
    
    if (lastCheckIn) {
        lastCheckIn.setHours(0, 0, 0, 0);
        const daysDiff = Math.floor((today - lastCheckIn) / (1000 * 60 * 60 * 24));
        
        if (daysDiff === 0) {
            // Already checked in today
            return AppData.streakData.currentStreak;
        } else if (daysDiff === 1) {
            // Consecutive day - increment streak
            AppData.streakData.currentStreak += 1;
        } else {
            // Streak broken - reset to 1
            AppData.streakData.currentStreak = 1;
        }
    } else {
        // First check-in
        AppData.streakData.currentStreak = 1;
    }
    
    // Update longest streak if needed
    if (AppData.streakData.currentStreak > AppData.streakData.longestStreak) {
        AppData.streakData.longestStreak = AppData.streakData.currentStreak;
    }
    
    // Update last check-in date
    AppData.streakData.lastCheckInDate = today.toISOString();
    Storage.save('streakData', AppData.streakData);
    
    return AppData.streakData.currentStreak;
}

function updateStreakDisplay() {
    const streakDisplay = document.getElementById('streakDisplay');
    const streakNumber = document.getElementById('streakNumber');
    const streakMessage = document.getElementById('streakMessage');
    const streakBadge = document.getElementById('streakBadge');
    const streakDays = document.getElementById('streakDays');
    const streakEncouragement = document.getElementById('streakEncouragement');
    const longestStreak = document.getElementById('longestStreak');
    const streakFlame = document.getElementById('streakFlame');
    
    const streak = AppData.streakData.currentStreak;
    const longest = AppData.streakData.longestStreak;
    
    // Update welcome section streak
    if (streakDisplay && streakNumber) {
        streakNumber.textContent = streak;
        
        // Add celebration animation for milestones
        if (streak > 0 && streak % 7 === 0) {
            streakDisplay.classList.add('streak-celebration');
            triggerConfetti();
            setTimeout(() => {
                streakDisplay.classList.remove('streak-celebration');
            }, 2000);
        }
        
        // Update message based on streak
        if (streakMessage) {
            if (streak === 0) {
                streakMessage.textContent = 'Start your journey today! 🌟';
            } else if (streak === 1) {
                streakMessage.textContent = 'Great start! Keep it going! 💪';
            } else if (streak < 7) {
                streakMessage.textContent = `${streak} days strong! You're amazing! 🔥`;
            } else if (streak < 30) {
                streakMessage.textContent = `${streak} days! You're on fire! 🚀`;
            } else {
                streakMessage.textContent = `${streak} days! You're unstoppable! 🏆`;
            }
        }
    }
    
    // Update dashboard streak card
    if (streakBadge) streakBadge.textContent = streak;
    if (streakDays) streakDays.textContent = streak === 1 ? '1 day' : `${streak} days`;
    if (longestStreak) longestStreak.textContent = longest;
    
    if (streakEncouragement) {
        if (streak === 0) {
            streakEncouragement.textContent = 'Start checking in daily to build your streak!';
        } else if (streak === 1) {
            streakEncouragement.textContent = 'Awesome! Come back tomorrow to keep it going! 💪';
        } else if (streak < 7) {
            streakEncouragement.textContent = `You're on a ${streak}-day streak! Keep it up! 🔥`;
        } else if (streak < 30) {
            streakEncouragement.textContent = `Incredible ${streak}-day streak! You're unstoppable! 🚀`;
        } else {
            streakEncouragement.textContent = `WOW! ${streak} days! You're a legend! 🏆`;
        }
    }
    
    // Animate flame based on streak
    if (streakFlame) {
        if (streak === 0) {
            streakFlame.textContent = '💤';
            streakFlame.style.animation = 'none';
        } else if (streak < 7) {
            streakFlame.textContent = '🔥';
            streakFlame.style.animation = 'flameFlicker 1s ease-in-out infinite';
        } else if (streak < 30) {
            streakFlame.textContent = '🔥🔥';
            streakFlame.style.animation = 'flameFlicker 0.8s ease-in-out infinite';
        } else {
            streakFlame.textContent = '🔥🔥🔥';
            streakFlame.style.animation = 'flameFlicker 0.6s ease-in-out infinite, flamePulse 2s ease-in-out infinite';
        }
    }
}

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initMoodCheckIn();
    initDiscovery();
    initPeerBoard();
    initMatching();
    initResources();
    initDashboard();
    initChatbot();
    initPrivacyNotice();
    initConfetti();
    initSuggestionDetailModal();
    updateStreakDisplay();
    
    // Show privacy notice on first visit
    if (!Storage.load('privacyAcknowledged')) {
        setTimeout(() => {
            document.getElementById('privacyNotice').style.display = 'block';
        }, 2000);
    }
});

// Navigation
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const menuToggle = document.getElementById('menuToggle');
    const navLinksContainer = document.querySelector('.nav-links');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinksContainer.style.display = 
                navLinksContainer.style.display === 'flex' ? 'none' : 'flex';
        });
    }
}

// Mood-Specific Actions Data
const MoodActions = {
    happy: [
        { type: 'checklist', icon: '✅', title: 'Daily Positivity Checklist', description: 'Track your happy moments' },
        { type: 'carousel', icon: '🎉', title: 'Campus Events', description: 'Discover fun activities' },
        { type: 'game', icon: '🎮', title: 'Gratitude Game', description: 'Play and spread joy' },
        { type: 'tracker', icon: '📊', title: 'Happiness Tracker', description: 'Monitor your positive days' }
    ],
    sad: [
        { type: 'checklist', icon: '💙', title: 'Self-Care Checklist', description: 'Take care of yourself' },
        { type: 'carousel', icon: '🤗', title: 'Support Resources', description: 'Find help and comfort' },
        { type: 'chat', icon: '💬', title: 'Support Chat', description: 'Talk to someone' },
        { type: 'tracker', icon: '📈', title: 'Mood Recovery Tracker', description: 'Track your progress' }
    ],
    stressed: [
        { type: 'checklist', icon: '🧘', title: 'Stress Relief Checklist', description: 'Manage your stress' },
        { type: 'carousel', icon: '🌿', title: 'Relaxation Techniques', description: 'Learn calming methods' },
        { type: 'game', icon: '🎯', title: 'Focus Game', description: 'Distract and refocus' },
        { type: 'tracker', icon: '📉', title: 'Stress Level Tracker', description: 'Monitor your stress' }
    ],
    confused: [
        { type: 'checklist', icon: '💡', title: 'Learning Checklist', description: 'Organize your studies' },
        { type: 'carousel', icon: '📚', title: 'Study Resources', description: 'Find helpful materials' },
        { type: 'chat', icon: '❓', title: 'Q&A Chat', description: 'Ask questions' },
        { type: 'tracker', icon: '📝', title: 'Understanding Tracker', description: 'Track your progress' }
    ],
    excited: [
        { type: 'checklist', icon: '🚀', title: 'Goal Checklist', description: 'Plan your achievements' },
        { type: 'carousel', icon: '🌟', title: 'Opportunities', description: 'Explore new possibilities' },
        { type: 'game', icon: '🎲', title: 'Motivation Game', description: 'Stay energized' },
        { type: 'tracker', icon: '📊', title: 'Achievement Tracker', description: 'Track your wins' }
    ],
    anxious: [
        { type: 'checklist', icon: '🌸', title: 'Calming Checklist', description: 'Ground yourself' },
        { type: 'carousel', icon: '🧘', title: 'Anxiety Relief', description: 'Find peace' },
        { type: 'chat', icon: '💙', title: 'Support Chat', description: 'Get reassurance' },
        { type: 'tracker', icon: '📊', title: 'Anxiety Tracker', description: 'Monitor your levels' }
    ],
    calm: [
        { type: 'checklist', icon: '☮️', title: 'Balance Checklist', description: 'Maintain your peace' },
        { type: 'carousel', icon: '🌱', title: 'Growth Resources', description: 'Continue growing' },
        { type: 'game', icon: '🎨', title: 'Creative Game', description: 'Express yourself' },
        { type: 'tracker', icon: '📈', title: 'Wellness Tracker', description: 'Track your balance' }
    ],
    motivated: [
        { type: 'checklist', icon: '💪', title: 'Action Checklist', description: 'Get things done' },
        { type: 'carousel', icon: '🎯', title: 'Goal Resources', description: 'Find your path' },
        { type: 'game', icon: '🏆', title: 'Achievement Game', description: 'Level up' },
        { type: 'tracker', icon: '📊', title: 'Progress Tracker', description: 'Track your success' }
    ]
};

// Mood Check-In
function initMoodCheckIn() {
    const moodButtons = document.querySelectorAll('.mood-btn');
    const moodSelected = document.getElementById('moodSelected');
    const moodSupportPanel = document.getElementById('moodSupportPanel');
    const supportPanelEmoji = document.getElementById('supportPanelEmoji');
    const supportPanelTitle = document.getElementById('supportPanelTitle');
    const moodMessage = document.getElementById('moodMessage');
    const suggestionsContainerMood = document.getElementById('suggestionsContainerMood');
    const continueBtn = document.getElementById('continueBtn');
    
    moodButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const mood = btn.getAttribute('data-mood');
            
            // Remove selected class from all buttons
            moodButtons.forEach(b => b.classList.remove('selected'));
            
            // Add selected class to clicked button
            btn.classList.add('selected');
            
            // Show confetti
            triggerConfetti();
            
            // Save mood
            const moodEntry = {
                mood: mood,
                timestamp: new Date().toISOString()
            };
            AppData.moods.push(moodEntry);
            Storage.save('moods', AppData.moods);
            
            // Update streak
            calculateStreak();
            updateStreakDisplay();
            
            // Update support panel
            moodSupportPanel.setAttribute('data-mood', mood);
            supportPanelEmoji.textContent = MoodEmojis[mood] || '😊';
            supportPanelTitle.textContent = MoodTitles[mood] || 'How are you feeling?';
            moodMessage.textContent = MoodMessages[mood] || MoodMessages.happy;
            
            // Display mood-specific suggestions
            const suggestions = MoodSuggestions[mood] || MoodSuggestions.happy;
            suggestionsContainerMood.innerHTML = suggestions.map((suggestion, index) => `
                <div class="suggestion-tile" 
                     data-suggestion="${suggestion.title}"
                     data-mood="${mood}"
                     data-index="${index}"
                     style="animation-delay: ${index * 0.1}s"
                     onclick="openSuggestionDetail('${mood}', ${index})">
                    <div class="suggestion-tile-icon">${suggestion.icon}</div>
                    <h4 class="suggestion-tile-title">${suggestion.title}</h4>
                    <p class="suggestion-tile-description">${suggestion.description}</p>
                </div>
            `).join('');
            
            // Show panel with animation
            moodSelected.style.display = 'block';
            
            // Scroll to suggestions panel smoothly
            setTimeout(() => {
                moodSelected.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 100);
            
            // Update dashboard
            updateDashboard();
        });
    });
    
    continueBtn.addEventListener('click', () => {
        document.getElementById('discovery').scrollIntoView({ behavior: 'smooth' });
    });
    
    // Initialize modal close handlers
    initMoodModal();
}

// Initialize Mood Modal
function initMoodModal() {
    const modalOverlay = document.getElementById('moodModalOverlay');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    
    modalCloseBtn.addEventListener('click', closeMoodModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeMoodModal();
        }
    });
    
    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            closeMoodModal();
        }
    });
}

// Open Mood Modal
function openMoodModal(mood) {
    const modalOverlay = document.getElementById('moodModalOverlay');
    const modal = document.getElementById('moodModal');
    const modalContent = document.getElementById('moodModalContent');
    
    // Set mood theme
    modal.setAttribute('data-mood', mood);
    
    // Build modal content
    const actions = MoodActions[mood] || MoodActions.happy;
    const emoji = MoodEmojis[mood] || '😊';
    const title = MoodTitles[mood] || 'How are you feeling?';
    const message = MoodMessages[mood] || MoodMessages.happy;
    
    modalContent.innerHTML = `
        <div class="modal-header">
            <span class="modal-header-emoji">${emoji}</span>
            <h2 class="modal-header-title">${title}</h2>
            <p class="modal-header-subtitle">${message}</p>
        </div>
        <div class="modal-actions">
            ${actions.map((action, index) => `
                <div class="modal-action-card" 
                     onclick="openActionComponent('${mood}', '${action.type}', ${index})"
                     style="animation: fadeInUp 0.5s ease ${index * 0.1}s both">
                    <span class="modal-action-icon">${action.icon}</span>
                    <h3 class="modal-action-title">${action.title}</h3>
                    <p class="modal-action-description">${action.description}</p>
                </div>
            `).join('')}
        </div>
    `;
    
    // Show modal
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Mood Modal
function closeMoodModal() {
    const modalOverlay = document.getElementById('moodModalOverlay');
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// Open Action Component
function openActionComponent(mood, type, index) {
    const modalContent = document.getElementById('moodModalContent');
    const actions = MoodActions[mood] || MoodActions.happy;
    const action = actions[index];
    
    let componentHTML = '';
    
    switch(type) {
        case 'checklist':
            componentHTML = generateChecklist(mood, action);
            break;
        case 'carousel':
            componentHTML = generateCarousel(mood, action);
            break;
        case 'game':
            componentHTML = generateGame(mood, action);
            break;
        case 'tracker':
            componentHTML = generateTracker(mood, action);
            break;
        case 'chat':
            componentHTML = generateChat(mood, action);
            break;
    }
    
    // Replace modal content with component
    modalContent.innerHTML = `
        <button class="modal-close-btn" onclick="openMoodModal('${mood}')" style="position: relative; top: 0; right: 0; margin-bottom: 1rem;">
            <i class="fas fa-arrow-left"></i> Back
        </button>
        <div class="modal-header">
            <span class="modal-header-emoji">${action.icon}</span>
            <h2 class="modal-header-title">${action.title}</h2>
            <p class="modal-header-subtitle">${action.description}</p>
        </div>
        ${componentHTML}
    `;
    
    // Initialize component-specific functionality
    initializeComponent(type, mood);
}

// Open Suggestion Detail Page
function openSuggestionDetail(mood, index) {
    const suggestions = MoodSuggestions[mood] || MoodSuggestions.happy;
    const suggestion = suggestions[index];
    
    if (!suggestion || !suggestion.detail) {
        // Fallback if detail doesn't exist
        alert(`Information about "${suggestion.title}" is coming soon!`);
        return;
    }
    
    const detailOverlay = document.getElementById('suggestionDetailOverlay');
    const detailContent = document.getElementById('suggestionDetailContent');
    const detail = suggestion.detail;
    
    // Build detail page content
    detailContent.innerHTML = `
        <div class="suggestion-detail-header">
            <span class="suggestion-detail-icon">${suggestion.icon}</span>
            <h2 class="suggestion-detail-title">${detail.heading}</h2>
        </div>
        <div class="suggestion-detail-body">
            <p class="suggestion-detail-text">${detail.content}</p>
            
            <div class="suggestion-detail-section">
                <h3 class="detail-section-title">
                    <i class="fas fa-lightbulb"></i> Helpful Tips
                </h3>
                <ul class="detail-tips-list">
                    ${detail.tips.map(tip => `<li>${tip}</li>`).join('')}
                </ul>
            </div>
            
            <div class="suggestion-detail-section">
                <h3 class="detail-section-title">
                    <i class="fas fa-star"></i> Benefits
                </h3>
                <p class="detail-benefits">${detail.benefits}</p>
            </div>
        </div>
        <div class="suggestion-detail-footer">
            <button class="btn-primary" onclick="closeSuggestionDetail()">
                <i class="fas fa-check"></i> Got it!
            </button>
        </div>
    `;
    
    // Set mood theme
    const detailModal = document.getElementById('suggestionDetailModal');
    detailModal.setAttribute('data-mood', mood);
    
    // Show modal
    detailOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Add sparkle effect
    triggerConfetti();
}

// Close Suggestion Detail
function closeSuggestionDetail() {
    const detailOverlay = document.getElementById('suggestionDetailOverlay');
    detailOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// Initialize Suggestion Detail Modal
function initSuggestionDetailModal() {
    const detailOverlay = document.getElementById('suggestionDetailOverlay');
    const closeBtn = document.getElementById('suggestionDetailClose');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', closeSuggestionDetail);
    }
    
    if (detailOverlay) {
        detailOverlay.addEventListener('click', (e) => {
            if (e.target === detailOverlay) {
                closeSuggestionDetail();
            }
        });
    }
    
    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && detailOverlay.classList.contains('active')) {
            closeSuggestionDetail();
        }
    });
}

// Create sparkle effect on element
function createSparkleEffect(element) {
    const sparkles = ['✨', '⭐', '🌟', '💫'];
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 5; i++) {
        const sparkle = document.createElement('div');
        sparkle.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
        sparkle.style.position = 'fixed';
        sparkle.style.left = rect.left + Math.random() * rect.width + 'px';
        sparkle.style.top = rect.top + Math.random() * rect.height + 'px';
        sparkle.style.fontSize = '1.5rem';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '10000';
        sparkle.style.animation = 'sparkleFloat 1s ease forwards';
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            sparkle.remove();
        }, 1000);
    }
}

function loadResources() {
    const grid = document.getElementById("resourcesGrid");
    grid.innerHTML = ""; // clear old items

    ResourcesData.forEach(resource => {
        const card = `
            <a href="${resource.link}" class="resource-card">
                <div class="resource-icon">${resource.icon}</div>
                <h3>${resource.title}</h3>
                <p>${resource.description}</p>
            </a>
        `;

        grid.innerHTML += card;
    });
}

// Call function on page load
window.onload = loadResources;


// Sparkle animation is now in CSS, no need to add via JS

// Discovery Section
function initDiscovery() {
    const searchInput = document.getElementById('discoverySearch');
    const optionCards = document.querySelectorAll('.option-card');
    const suggestionsContainer = document.getElementById('suggestionsContainer');
    
    // Search functionality
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        if (query.length > 2) {
            showSuggestions(query);
        } else {
            suggestionsContainer.innerHTML = '';
        }
    });
    
    // Option cards
    optionCards.forEach(card => {
        card.addEventListener('click', () => {
            const option = card.getAttribute('data-option');
            handleDiscoveryOption(option);
        });
    });
}

function handleDiscoveryOption(option) {
    const suggestionsContainer = document.getElementById('suggestionsContainer');
    let suggestions = [];
    
    switch(option) {
        case 'study-group':
            suggestions = [
                { title: 'CS101 Study Group', description: 'Weekly sessions every Tuesday 6 PM', tags: ['CS101', 'Study'] },
                { title: 'Math Help Sessions', description: 'Drop-in tutoring available', tags: ['Math', 'Tutoring'] },
                { title: 'Biology Study Circle', description: 'Group study for Biology 101', tags: ['Biology', 'Study'] }
            ];
            break;
        case 'isolated':
            suggestions = [
                { title: 'Join Campus Clubs', description: 'Connect with students who share your interests', tags: ['Social', 'Community'] },
                { title: 'Wellness Support Group', description: 'A safe space to connect and share', tags: ['Wellness', 'Support'] },
                { title: 'Peer Connection Board', description: 'Share and connect with other students', tags: ['Social', 'Support'] }
            ];
            break;
        case 'counselor':
            suggestions = [
                { title: 'Counseling Services', description: 'Professional mental health support available', tags: ['Wellness', 'Support'] },
                { title: 'Crisis Support Line', description: '24/7 support when you need it most', tags: ['Emergency', 'Support'] },
                { title: 'Wellness Resources', description: 'Self-help resources and tools', tags: ['Wellness', 'Resources'] }
            ];
            break;
        case 'course-help':
            suggestions = [
                { title: 'Academic Tutoring', description: 'Get help from peer tutors', tags: ['Academic', 'Tutoring'] },
                { title: 'Course Discussion Groups', description: 'Connect with classmates', tags: ['Academic', 'Study'] },
                { title: 'Office Hours Finder', description: 'Find your professor\'s office hours', tags: ['Academic', 'Help'] }
            ];
            break;
    }
    
    displaySuggestions(suggestions);
    triggerConfetti();
}

function showSuggestions(query) {
    const suggestions = [
        { title: 'Study Groups', description: `Find study groups related to "${query}"`, tags: ['Study', 'Groups'] },
        { title: 'Tutoring Services', description: `Get help with "${query}"`, tags: ['Tutoring', 'Help'] },
        { title: 'Peer Connections', description: `Connect with students interested in "${query}"`, tags: ['Social', 'Connect'] },
        { title: 'Resources', description: `Explore resources about "${query}"`, tags: ['Resources', 'Info'] }
    ];
    
    displaySuggestions(suggestions);
}

function displaySuggestions(suggestions) {
    const container = document.getElementById('suggestionsContainer');
    container.innerHTML = suggestions.map((suggestion, index) => `
        <div class="suggestion-card" onclick="handleSuggestionClick('${suggestion.title.replace(/'/g, "\\'")}')">
            <h4>${suggestion.title}</h4>
            <p>${suggestion.description}</p>
            <div class="suggestion-tags">
                ${suggestion.tags.map(tag => `<span class="suggestion-tag">${tag}</span>`).join('')}
            </div>
        </div>
    `).join('');
    
    // Add animation
    container.querySelectorAll('.suggestion-card').forEach((card, index) => {
        card.style.animation = `fadeInUp 0.5s ease ${index * 0.1}s both`;
    });
}

function handleSuggestionClick(title) {
    // Simple interaction: Show a confirmation or detail
    alert(`You selected: ${title}\n\n(In a full version, this would open more details or a signup form!)`);

    // Add a fun confetti pop when clicked
    triggerConfetti();
}

// Peer Board
function initPeerBoard() {
    const newPostBtn = document.getElementById('newPostBtn');
    const filterTags = document.querySelectorAll('.filter-tag');
    const postsContainer = document.getElementById('postsContainer');
    
    // Load and display posts
    renderPosts();
    
    // New post button
    newPostBtn.addEventListener('click', () => {
        showNewPostModal();
    });
    
    // Filter tags
    filterTags.forEach(tag => {
        tag.addEventListener('click', () => {
            filterTags.forEach(t => t.classList.remove('active'));
            tag.classList.add('active');
            const filter = tag.getAttribute('data-filter');
            renderPosts(filter);
        });
    });
}

function renderPosts(filter = 'all') {
    const postsContainer = document.getElementById('postsContainer');
    let posts = AppData.posts;
    
    if (filter !== 'all') {
        posts = posts.filter(post => post.type === filter);
    }
    
    postsContainer.innerHTML = posts.map(post => `
        <div class="post-card">
            <div class="post-header">
                <div class="post-avatar">${post.author.charAt(0)}</div>
                <div>
                    <strong>${post.author}</strong>
                    <div style="font-size: 0.85rem; color: var(--text-light);">
                        ${formatTimestamp(post.timestamp)}
                    </div>
                </div>
            </div>
            <div class="post-content">${post.content}</div>
            <div class="post-actions">
                <button class="post-action-btn" onclick="reactToPost(${post.id})">
                    <i class="fas fa-heart"></i> ${post.reactions || 0}
                </button>
                <button class="post-action-btn" onclick="replyToPost(${post.id})">
                    <i class="fas fa-reply"></i> Reply
                </button>
                <button class="post-action-btn" onclick="offerHelp(${post.id})">
                    <i class="fas fa-hand-holding-heart"></i> Offer Help
                </button>
            </div>
        </div>
    `).join('');
}

function showNewPostModal() {
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>Share Something</h2>
                <button class="modal-close" onclick="this.closest('.modal').remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <form class="modal-form" onsubmit="submitNewPost(event)">
                <textarea placeholder="What's on your mind?" required></textarea>
                <select required>
                    <option value="">Select category</option>
                    <option value="support">Support</option>
                    <option value="study">Study</option>
                    <option value="social">Social</option>
                </select>
                <button type="submit" class="btn-primary">Post</button>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

function submitNewPost(event) {
    event.preventDefault();
    const form = event.target;
    const content = form.querySelector('textarea').value;
    const type = form.querySelector('select').value;
    
    const newPost = {
        id: Date.now(),
        type: type,
        content: content,
        author: 'You',
        timestamp: new Date().toISOString(),
        reactions: 0
    };
    
    AppData.posts.unshift(newPost);
    Storage.save('posts', AppData.posts);
    renderPosts();
    
    event.target.closest('.modal').remove();
    triggerConfetti();
}

function reactToPost(postId) {
    const post = AppData.posts.find(p => p.id === postId);
    if (post) {
        post.reactions = (post.reactions || 0) + 1;
        Storage.save('posts', AppData.posts);
        renderPosts();
        triggerConfetti();
    }
}

function replyToPost(postId) {
    alert('Reply feature coming soon! For now, you can post a new message on the board.');
}

function offerHelp(postId) {
    const post = AppData.posts.find(p => p.id === postId);
    if (post) {
        alert(`Great! Your offer to help with "${post.content.substring(0, 30)}..." has been noted.`);
        triggerConfetti();
    }
}

function formatTimestamp(timestamp) {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    if (days < 7) return `${days} day${days > 1 ? 's' : ''} ago`;
    return date.toLocaleDateString();
}

// Smart Matching
function initMatching() {
    const tagButtons = document.querySelectorAll('.tag-btn');
    const findMatchesBtn = document.getElementById('findMatchesBtn');
    
    tagButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            btn.classList.toggle('selected');
            const tag = btn.getAttribute('data-tag');
            
            if (btn.classList.contains('selected')) {
                if (!AppData.selectedTags.includes(tag)) {
                    AppData.selectedTags.push(tag);
                }
            } else {
                AppData.selectedTags = AppData.selectedTags.filter(t => t !== tag);
            }
            
            Storage.save('selectedTags', AppData.selectedTags);
        });
    });
    
    findMatchesBtn.addEventListener('click', () => {
        findMatches();
    });
}

function findMatches() {
    const matchesContainer = document.getElementById('matchesContainer');
    const selectedTags = AppData.selectedTags;
    
    if (selectedTags.length === 0) {
        alert('Please select at least one interest to find matches!');
        return;
    }
    
    // Generate mock matches based on selected tags
    const mockMatches = [
        { name: 'Deepak', tags: selectedTags.slice(0, 3), avatar: 'D' },
        { name: 'Sambit', tags: selectedTags.slice(1, 4), avatar: 'S' },
        { name: 'Arayan', tags: selectedTags.slice(0, 2), avatar: 'A' },
        { name: 'Siddharth', tags: selectedTags.slice(2, 5), avatar: 'S' }
    ];
    
    matchesContainer.innerHTML = mockMatches.map(match => `
        <div class="match-card">
            <div class="match-avatar">${match.avatar}</div>
            <div class="match-name">${match.name}</div>
            <div class="match-tags">
                ${match.tags.map(tag => `<span class="match-tag">${tag}</span>`).join('')}
            </div>
            <button class="btn-primary" style="width: 100%; margin-top: 1rem;" onclick="connectWithMatch('${match.name}')">
                Connect
            </button>
        </div>
    `).join('');
    
    triggerConfetti();
}

function connectWithMatch(name) {
    const connection = {
        name: name,
        timestamp: new Date().toISOString()
    };
    
    AppData.connections.push(connection);
    Storage.save('connections', AppData.connections);
    updateDashboard();
    alert(`Connected with ${name}! Check your dashboard to see your connections.`);
    triggerConfetti();
}

// Resources
function initResources() {
    const resourcesGrid = document.getElementById('resourcesGrid');
    
    resourcesGrid.innerHTML = ResourcesData.map(resource => `
        <div class="resource-card" onclick="openResource(${resource.id})">
            <div class="resource-icon">${resource.icon}</div>
            <h3>${resource.title}</h3>
            <p>${resource.description}</p>
            <button class="btn-primary" style="width: 100%;">Learn More</button>
        </div>
    `).join('');
}

function openResource(id) {
    const resource = ResourcesData.find(r => r.id === id);
    if (resource) {
        alert(`Opening ${resource.title}...\n\n${resource.description}\n\n(In a real app, this would navigate to more details!)`);
    }
}

// Dashboard
function initDashboard() {
    updateDashboard();
}

function updateDashboard() {
    updateMoodChart();
    updateConnections();
    updateRecommendations();
    updateStreakDisplay();
}

function updateMoodChart() {
    const moodChart = document.getElementById('moodChart');
    const moods = AppData.moods.slice(-7); // Last 7 moods
    
    if (moods.length === 0) {
        moodChart.innerHTML = '<p style="text-align: center; color: var(--text-light);">No mood data yet. Check in with your mood above!</p>';
        return;
    }
    
    const moodCounts = {};
    moods.forEach(m => {
        moodCounts[m.mood] = (moodCounts[m.mood] || 0) + 1;
    });
    
    const maxCount = Math.max(...Object.values(moodCounts));
    
    moodChart.innerHTML = Object.entries(moodCounts).map(([mood, count]) => {
        const height = (count / maxCount) * 100;
        return `
            <div class="mood-bar" style="height: ${height}%" title="${mood}: ${count}">
                <div style="position: absolute; bottom: -25px; width: 100%; text-align: center; font-size: 0.75rem;">
                    ${mood}
                </div>
            </div>
        `;
    }).join('');
}

function updateConnections() {
    const connectionsList = document.getElementById('connectionsList');
    const connections = AppData.connections.slice(-5).reverse();
    
    if (connections.length === 0) {
        connectionsList.innerHTML = '<p style="text-align: center; color: var(--text-light);">No connections yet. Use "Find My Tribe" to connect!</p>';
        return;
    }
    
    connectionsList.innerHTML = connections.map(conn => `
        <div class="connection-item">
            <div class="connection-avatar">${conn.name.charAt(0)}</div>
            <div>
                <strong>${conn.name}</strong>
                <div style="font-size: 0.85rem; color: var(--text-light);">
                    Connected ${formatTimestamp(conn.timestamp)}
                </div>
            </div>
        </div>
    `).join('');
}

function updateRecommendations() {
    const recommendationsList = document.getElementById('recommendationsList');
    const recommendations = [
        { text: 'Check in with your mood daily to track your well-being', icon: '😊' },
        { text: 'Join a study group to boost your academic performance', icon: '📚' },
        { text: 'Connect with peers who share your interests', icon: '👥' },
        { text: 'Explore campus resources for additional support', icon: '🌟' }
    ];
    
    recommendationsList.innerHTML = recommendations.map(rec => `
        <div class="recommendation-item">
            <span style="font-size: 1.5rem; margin-right: 0.5rem;">${rec.icon}</span>
            ${rec.text}
        </div>
    `).join('');
}

// Chatbot
function initChatbot() {
    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatbotWindow = document.getElementById('chatbotWindow');
    const chatbotClose = document.getElementById('chatbotClose');
    const chatbotInput = document.getElementById('chatbotInput');
    const chatbotSend = document.getElementById('chatbotSend');
    
    chatbotToggle.addEventListener('click', () => {
        chatbotWindow.classList.toggle('active');
    });
    
    chatbotClose.addEventListener('click', () => {
        chatbotWindow.classList.remove('active');
    });
    
    const sendMessage = async () => {
        const input = chatbotInput.value.trim();
        console.log('User input:', input);
        if (!input) return;

        // 1. Add User Message immediately
        addUserMessage(input);
        chatbotInput.value = '';

        // 2. Show "Typing..." indicator
        const messagesContainer = document.getElementById('chatbotMessages');
        const loadingDiv = document.createElement('div');
        loadingDiv.className = 'bot-message loading-message';
        loadingDiv.innerHTML = '<p><em>Thinking... <i class="fas fa-spinner fa-spin"></i></em></p>';
        messagesContainer.appendChild(loadingDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;

        // 3. Call OpenAI API
        try {
            // We use the new function we created in Step 3
            // NEW:
            const responseText = await getGeminiResponse(input);
            console.log('Bot response:', responseText);

            // Remove loading indicator
            messagesContainer.removeChild(loadingDiv);

            // Add Bot Response
            addBotMessage(responseText);

        } catch (error) {
            // Remove loading indicator even if there is an error
            if (loadingDiv.parentNode) messagesContainer.removeChild(loadingDiv);
            addBotMessage("Sorry, I couldn't connect right now.");
        }
    };
    
    chatbotSend.addEventListener('click', sendMessage);
    chatbotInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
}

function addUserMessage(text) {
    const messagesContainer = document.getElementById('chatbotMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'user-message';
    messageDiv.innerHTML = `<p>${text}</p>`;
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function addBotMessage(text) {
    const messagesContainer = document.getElementById('chatbotMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'bot-message';
    messageDiv.innerHTML = `<p>${text}</p>`;
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

async function getGeminiResponse(userMessage) {
    // We switched to 'gemini-2.0-flash' because it is listed in your available models
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`;

    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{ text: userMessage }]
                }]
            })
        });

        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }

        const data = await response.json();

        // Return the text directly
        return data.candidates[0].content.parts[0].text;

    } catch (error) {
        console.error('Gemini API Error:', error);
        return "I'm having trouble connecting right now. Please try again later.";
    }
}

// Privacy Notice
function initPrivacyNotice() {
    const privacyClose = document.getElementById('privacyClose');
    
    privacyClose.addEventListener('click', () => {
        document.getElementById('privacyNotice').style.display = 'none';
        Storage.save('privacyAcknowledged', true);
    });
}

// Confetti Animation
function initConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    if (!canvas) return;
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

function triggerConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const confetti = [];
    const colors = ['#8B5CF6', '#F97316', '#3B82F6', '#10B981', '#EC4899', '#F59E0B', '#FFC107', '#E91E63'];
    const emojis = ['✨', '⭐', '🌟', '💫', '🎉', '🎊', '🔥', '💎'];
    
    // Create both colored squares and emoji confetti
    for (let i = 0; i < 80; i++) {
        const isEmoji = Math.random() > 0.5;
        confetti.push({
            x: Math.random() * canvas.width,
            y: -10,
            vx: (Math.random() - 0.5) * 3,
            vy: Math.random() * 4 + 2,
            color: colors[Math.floor(Math.random() * colors.length)],
            emoji: emojis[Math.floor(Math.random() * emojis.length)],
            isEmoji: isEmoji,
            size: Math.random() * 8 + 4,
            rotation: Math.random() * 360,
            rotationSpeed: (Math.random() - 0.5) * 10
        });
    }
    
    let animationId;
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        confetti.forEach((c, i) => {
            ctx.save();
            ctx.translate(c.x, c.y);
            ctx.rotate(c.rotation * Math.PI / 180);
            
            if (c.isEmoji) {
                ctx.font = `${c.size}px Arial`;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(c.emoji, 0, 0);
            } else {
                ctx.fillStyle = c.color;
                ctx.fillRect(-c.size / 2, -c.size / 2, c.size, c.size);
            }
            
            ctx.restore();
            
            c.x += c.vx;
            c.y += c.vy;
            c.rotation += c.rotationSpeed;
            c.vy += 0.1; // Gravity effect
            
            if (c.y > canvas.height + 20) {
                confetti.splice(i, 1);
            }
        });
        
        if (confetti.length > 0) {
            animationId = requestAnimationFrame(animate);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }
    
    animate();
}

// Component Generators
function generateChecklist(mood, action) {
    const checklistItems = {
        happy: ['Share a positive moment', 'Help someone today', 'Practice gratitude', 'Do something fun', 'Connect with friends'],
        sad: ['Take a warm shower', 'Reach out to someone', 'Do something you enjoy', 'Practice self-compassion', 'Get some rest'],
        stressed: ['Take 5 deep breaths', 'Go for a walk', 'Listen to calming music', 'Do a quick stretch', 'Write down your thoughts'],
        confused: ['Break down the problem', 'Ask for clarification', 'Review your notes', 'Take a break', 'Try a different approach'],
        excited: ['Set a new goal', 'Share your excitement', 'Plan next steps', 'Celebrate the moment', 'Channel the energy'],
        anxious: ['Practice breathing exercises', 'Use grounding techniques', 'Talk to someone', 'Take a break', 'Focus on the present'],
        calm: ['Maintain this state', 'Use this time productively', 'Help others find peace', 'Practice mindfulness', 'Enjoy the moment'],
        motivated: ['Set specific goals', 'Create an action plan', 'Start immediately', 'Track your progress', 'Stay accountable']
    };
    
    const items = checklistItems[mood] || checklistItems.happy;
    const storageKey = `checklist_${mood}_${action.title}`;
    const savedItems = Storage.load(storageKey, []);
    
    return `
        <div class="checklist-container">
            ${items.map((item, index) => {
                const isChecked = savedItems.includes(index);
                return `
                    <div class="checklist-item ${isChecked ? 'completed' : ''}" onclick="toggleChecklistItem('${storageKey}', ${index}, this)">
                        <div class="checklist-checkbox ${isChecked ? 'checked' : ''}"></div>
                        <span class="checklist-label">${item}</span>
                    </div>
                `;
            }).join('')}
        </div>
    `;
}

function generateCarousel(mood, action) {
    const carouselData = {
        happy: [
            { icon: '🎉', title: 'Campus Festival', description: 'Join the annual celebration this weekend!' },
            { icon: '🎨', title: 'Art Workshop', description: 'Express your creativity with peers' },
            { icon: '🎵', title: 'Music Night', description: 'Enjoy live performances' },
            { icon: '🏃', title: 'Sports Day', description: 'Get active and have fun' }
        ],
        sad: [
            { icon: '💙', title: 'Support Group', description: 'Connect with others who understand' },
            { icon: '🤗', title: 'Counseling Services', description: 'Professional help is available' },
            { icon: '📞', title: 'Crisis Hotline', description: '24/7 support when you need it' },
            { icon: '🌱', title: 'Wellness Workshop', description: 'Learn self-care techniques' }
        ],
        stressed: [
            { icon: '🧘', title: 'Meditation Session', description: 'Find your inner peace' },
            { icon: '🌿', title: 'Nature Walk', description: 'Reconnect with nature' },
            { icon: '💆', title: 'Relaxation Workshop', description: 'Learn stress management' },
            { icon: '🎵', title: 'Calming Music', description: 'Soothing sounds to relax' }
        ],
        confused: [
            { icon: '📚', title: 'Study Groups', description: 'Learn together with peers' },
            { icon: '💡', title: 'Tutoring Services', description: 'Get personalized help' },
            { icon: '📖', title: 'Resource Library', description: 'Access helpful materials' },
            { icon: '❓', title: 'Q&A Sessions', description: 'Ask your questions' }
        ],
        excited: [
            { icon: '🚀', title: 'Innovation Lab', description: 'Explore new ideas' },
            { icon: '🌟', title: 'Leadership Program', description: 'Develop your skills' },
            { icon: '🎯', title: 'Goal Setting Workshop', description: 'Plan your future' },
            { icon: '💼', title: 'Career Fair', description: 'Discover opportunities' }
        ],
        anxious: [
            { icon: '🌸', title: 'Anxiety Support', description: 'Connect with others' },
            { icon: '🧘', title: 'Mindfulness Class', description: 'Learn calming techniques' },
            { icon: '💙', title: 'Therapy Resources', description: 'Professional support' },
            { icon: '🌙', title: 'Sleep Workshop', description: 'Improve your rest' }
        ],
        calm: [
            { icon: '☮️', title: 'Peace Circle', description: 'Maintain your balance' },
            { icon: '🌱', title: 'Growth Workshop', description: 'Continue developing' },
            { icon: '🎨', title: 'Creative Space', description: 'Express yourself' },
            { icon: '📖', title: 'Reading Club', description: 'Expand your mind' }
        ],
        motivated: [
            { icon: '💪', title: 'Fitness Challenge', description: 'Push your limits' },
            { icon: '🎯', title: 'Goal Achievement', description: 'Reach your targets' },
            { icon: '🏆', title: 'Success Stories', description: 'Get inspired' },
            { icon: '📈', title: 'Progress Tracking', description: 'Monitor your growth' }
        ]
    };
    
    const slides = carouselData[mood] || carouselData.happy;
    
    return `
        <div class="carousel-container">
            <div class="carousel-track" id="carouselTrack">
                ${slides.map((slide, index) => `
                    <div class="carousel-slide" style="background: ${getMoodGradient(mood)}">
                        <div class="carousel-slide-icon">${slide.icon}</div>
                        <h3 class="carousel-slide-title">${slide.title}</h3>
                        <p class="carousel-slide-description">${slide.description}</p>
                    </div>
                `).join('')}
            </div>
            <div class="carousel-controls">
                <button class="carousel-btn" onclick="moveCarousel(-1)">
                    <i class="fas fa-chevron-left"></i>
                </button>
                <button class="carousel-btn" onclick="moveCarousel(1)">
                    <i class="fas fa-chevron-right"></i>
                </button>
            </div>
            <div class="carousel-dots">
                ${slides.map((_, index) => `
                    <button class="carousel-dot ${index === 0 ? 'active' : ''}" onclick="goToCarouselSlide(${index})"></button>
                `).join('')}
            </div>
        </div>
    `;
}

function generateGame(mood, action) {
    const gameTypes = {
        happy: { name: 'Gratitude Game', goal: 'List things you\'re grateful for' },
        stressed: { name: 'Focus Game', goal: 'Match pairs to relax' },
        excited: { name: 'Motivation Game', goal: 'Complete challenges' },
        calm: { name: 'Creative Game', goal: 'Express yourself' },
        motivated: { name: 'Achievement Game', goal: 'Level up your progress' }
    };
    
    const game = gameTypes[mood] || gameTypes.happy;
    const storageKey = `game_${mood}_score`;
    const score = Storage.load(storageKey, 0);
    
    return `
        <div class="game-container">
            <div class="game-score">Score: <span id="gameScore">${score}</span></div>
            <p style="margin-bottom: 1.5rem; color: var(--text-light);">${game.goal}</p>
            <button class="game-button" onclick="playGame('${mood}', '${storageKey}')">
                ${mood === 'stressed' ? 'Match Pairs' : mood === 'excited' ? 'Start Challenge' : 'Play Now'}
            </button>
            <div class="game-result" id="gameResult"></div>
        </div>
    `;
}

function generateTracker(mood, action) {
    const trackerTypes = {
        happy: { label: 'Happy Days', unit: 'days' },
        sad: { label: 'Recovery Progress', unit: '%' },
        stressed: { label: 'Stress Level', unit: '/10' },
        confused: { label: 'Understanding', unit: '%' },
        excited: { label: 'Achievements', unit: 'completed' },
        anxious: { label: 'Anxiety Level', unit: '/10' },
        calm: { label: 'Balance Days', unit: 'days' },
        motivated: { label: 'Goals Completed', unit: 'goals' }
    };
    
    const tracker = trackerTypes[mood] || trackerTypes.happy;
    const storageKey = `tracker_${mood}`;
    const value = Storage.load(storageKey, 0);
    const maxValue = mood === 'stressed' || mood === 'anxious' ? 10 : 100;
    const percentage = (value / maxValue) * 100;
    
    return `
        <div class="tracker-container">
            <div class="tracker-item">
                <span class="tracker-label">${tracker.label}</span>
                <span class="tracker-value">${value}${tracker.unit}</span>
            </div>
            <div class="tracker-progress">
                <div class="tracker-progress-bar" style="width: ${percentage}%"></div>
            </div>
            <button class="tracker-button" onclick="updateTracker('${mood}', '${storageKey}', ${maxValue})">
                ${mood === 'stressed' || mood === 'anxious' ? 'Log Current Level' : 'Add Progress'}
            </button>
        </div>
    `;
}

function generateChat(mood, action) {
    const chatPrompts = {
        sad: ['I\'m feeling down', 'I need someone to talk to', 'How can I feel better?'],
        confused: ['I don\'t understand this', 'Can you help me?', 'Where do I start?'],
        anxious: ['I\'m feeling anxious', 'How do I calm down?', 'I need support']
    };
    
    const prompts = chatPrompts[mood] || ['Hello', 'I need help', 'Tell me more'];
    
    return `
        <div class="chat-popup-container">
            <div class="chat-messages" id="chatMessages">
                <div class="chat-message bot">
                    <p>Hi! I'm here to help. How can I support you today? 💙</p>
                </div>
            </div>
            <div class="chat-input-container">
                <input type="text" class="chat-input" id="chatInput" placeholder="Type your message...">
                <button class="chat-send-btn" onclick="sendChatMessage('${mood}')">
                    <i class="fas fa-paper-plane"></i>
                </button>
            </div>
            <div style="display: flex; gap: 0.5rem; margin-top: 0.5rem; flex-wrap: wrap;">
                ${prompts.map(prompt => `
                    <button class="btn-small" onclick="useChatPrompt('${prompt}', '${mood}')" style="font-size: 0.8rem;">
                        ${prompt}
                    </button>
                `).join('')}
            </div>
        </div>
    `;
}

function getMoodGradient(mood) {
    const gradients = {
        happy: 'linear-gradient(135deg, #FFC107 0%, #FF9800 100%)',
        sad: 'linear-gradient(135deg, #2196F3 0%, #3F51B5 100%)',
        stressed: 'linear-gradient(135deg, #F44336 0%, #E91E63 100%)',
        confused: 'linear-gradient(135deg, #9C27B0 0%, #673AB7 100%)',
        excited: 'linear-gradient(135deg, #FF5722 0%, #FF9800 100%)',
        anxious: 'linear-gradient(135deg, #FF4081 0%, #E91E63 100%)',
        calm: 'linear-gradient(135deg, #4CAF50 0%, #8BC34A 100%)',
        motivated: 'linear-gradient(135deg, #00BCD4 0%, #009688 100%)'
    };
    return gradients[mood] || gradients.happy;
}

// Initialize Component Functionality
function initializeComponent(type, mood) {
    switch(type) {
        case 'carousel':
            window.currentCarouselIndex = 0;
            break;
        case 'chat':
            const chatInput = document.getElementById('chatInput');
            if (chatInput) {
                chatInput.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') {
                        sendChatMessage(mood);
                    }
                });
            }
            break;
    }
}

// Component Interaction Functions
function toggleChecklistItem(storageKey, index, element) {
    const savedItems = Storage.load(storageKey, []);
    const checkbox = element.querySelector('.checklist-checkbox');
    const label = element.querySelector('.checklist-label');
    
    if (savedItems.includes(index)) {
        savedItems.splice(savedItems.indexOf(index), 1);
        checkbox.classList.remove('checked');
        element.classList.remove('completed');
    } else {
        savedItems.push(index);
        checkbox.classList.add('checked');
        element.classList.add('completed');
        triggerConfetti();
    }
    
    Storage.save(storageKey, savedItems);
}

function moveCarousel(direction) {
    const track = document.getElementById('carouselTrack');
    const slides = track.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.carousel-dot');
    
    window.currentCarouselIndex = (window.currentCarouselIndex || 0) + direction;
    
    if (window.currentCarouselIndex < 0) {
        window.currentCarouselIndex = slides.length - 1;
    } else if (window.currentCarouselIndex >= slides.length) {
        window.currentCarouselIndex = 0;
    }
    
    track.style.transform = `translateX(-${window.currentCarouselIndex * 100}%)`;
    
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === window.currentCarouselIndex);
    });
}

function goToCarouselSlide(index) {
    window.currentCarouselIndex = index;
    const track = document.getElementById('carouselTrack');
    const dots = document.querySelectorAll('.carousel-dot');
    
    track.style.transform = `translateX(-${index * 100}%)`;
    
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

function playGame(mood, storageKey) {
    const resultDiv = document.getElementById('gameResult');
    const scoreSpan = document.getElementById('gameScore');
    const currentScore = parseInt(scoreSpan.textContent) || 0;
    const newScore = currentScore + Math.floor(Math.random() * 10) + 1;
    
    scoreSpan.textContent = newScore;
    Storage.save(storageKey, newScore);
    
    const messages = {
        happy: ['Great job! 🌟', 'You\'re amazing! ✨', 'Keep it up! 💪'],
        stressed: ['Nice focus! 🎯', 'You\'re doing great! 🌿', 'Stay calm! ☮️'],
        excited: ['Awesome! 🚀', 'You\'re on fire! 🔥', 'Keep going! 💪'],
        calm: ['Peaceful! ☮️', 'Well done! 🌱', 'Stay balanced! ✨'],
        motivated: ['Level up! 🏆', 'Achievement unlocked! 🎯', 'You\'re unstoppable! 💪']
    };
    
    const messageList = messages[mood] || messages.happy;
    resultDiv.textContent = messageList[Math.floor(Math.random() * messageList.length)];
    resultDiv.style.color = 'var(--primary-green)';
    
    triggerConfetti();
}

function updateTracker(mood, storageKey, maxValue) {
    const valueSpan = document.querySelector('.tracker-value');
    const progressBar = document.querySelector('.tracker-progress-bar');
    let currentValue = Storage.load(storageKey, 0);
    
    if (mood === 'stressed' || mood === 'anxious') {
        // For stress/anxiety, allow user to input level
        const level = prompt(`Rate your ${mood === 'stressed' ? 'stress' : 'anxiety'} level (1-10):`);
        if (level && !isNaN(level) && level >= 1 && level <= 10) {
            currentValue = parseInt(level);
        }
    } else {
        currentValue = Math.min(currentValue + 1, maxValue);
    }
    
    Storage.save(storageKey, currentValue);
    const percentage = (currentValue / maxValue) * 100;
    
    valueSpan.textContent = `${currentValue}${mood === 'stressed' || mood === 'anxious' ? '/10' : mood === 'excited' ? ' completed' : mood === 'calm' || mood === 'happy' ? ' days' : '%'}`;
    progressBar.style.width = `${percentage}%`;
    
    triggerConfetti();
}

function sendChatMessage(mood) {
    const input = document.getElementById('chatInput');
    const messagesContainer = document.getElementById('chatMessages');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Add user message
    const userMsg = document.createElement('div');
    userMsg.className = 'chat-message user';
    userMsg.innerHTML = `<p>${message}</p>`;
    messagesContainer.appendChild(userMsg);
    
    input.value = '';
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    // Bot response
    setTimeout(() => {
        const botResponses = {
            sad: ['I understand. You\'re not alone in this. 💙', 'It\'s okay to feel this way. Would you like to talk more?', 'I\'m here for you. Let\'s work through this together.'],
            confused: ['Let me help clarify that for you. 💡', 'That\'s a great question! Here\'s what I think...', 'I can help you understand this better.'],
            anxious: ['Take a deep breath. You\'re safe. 🌸', 'I understand anxiety can be overwhelming. Let\'s take it step by step.', 'You\'re doing great. Remember to breathe. 💙']
        };
        
        const responses = botResponses[mood] || ['I\'m here to help! 💙', 'Tell me more about that.', 'How can I support you?'];
        const response = responses[Math.floor(Math.random() * responses.length)];
        
        const botMsg = document.createElement('div');
        botMsg.className = 'chat-message bot';
        botMsg.innerHTML = `<p>${response}</p>`;
        messagesContainer.appendChild(botMsg);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 500);
}

function useChatPrompt(prompt, mood) {
    document.getElementById('chatInput').value = prompt;
    sendChatMessage(mood);
}

// Make functions globally available for inline event handlers
window.reactToPost = reactToPost;
window.replyToPost = replyToPost;
window.offerHelp = offerHelp;
window.connectWithMatch = connectWithMatch;
window.openResource = openResource;
window.handleSuggestionClick = handleSuggestionClick;
window.openMoodModal = openMoodModal;
window.openActionComponent = openActionComponent;
window.toggleChecklistItem = toggleChecklistItem;
window.moveCarousel = moveCarousel;
window.goToCarouselSlide = goToCarouselSlide;
window.playGame = playGame;
window.updateTracker = updateTracker;
window.sendChatMessage = sendChatMessage;
window.useChatPrompt = useChatPrompt;
window.openSuggestionDetail = openSuggestionDetail;
window.closeSuggestionDetail = closeSuggestionDetail;

