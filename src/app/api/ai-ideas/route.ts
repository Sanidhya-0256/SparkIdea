import { NextRequest, NextResponse } from 'next/server';

const ideaCategories = [
  'AI & Machine Learning',
  'Web Development',
  'Mobile Apps',
  'Blockchain',
  'IoT & Hardware',
  'Healthcare',
  'Education',
  'Environment',
  'Finance',
  'Social Impact',
  'Gaming',
  'Productivity',
  'Security',
  'Data Science',
  'AR/VR'
];

const technologies = [
  'React', 'Vue.js', 'Angular', 'Node.js', 'Python', 'TensorFlow', 'PyTorch',
  'Blockchain', 'Smart Contracts', 'Flutter', 'React Native', 'AWS', 'Azure',
  'Docker', 'Kubernetes', 'MongoDB', 'PostgreSQL', 'Redis', 'GraphQL',
  'WebRTC', 'Web3', 'NFT', 'Machine Learning', 'Deep Learning', 'NLP',
  'Computer Vision', 'Arduino', 'Raspberry Pi', 'IoT', '5G', 'Edge Computing'
];

const problems = [
  'Climate Change', 'Healthcare Access', 'Education Inequality', 'Food Security',
  'Mental Health', 'Financial Inclusion', 'Cybersecurity', 'Data Privacy',
  'Urban Transportation', 'Waste Management', 'Energy Efficiency', 'Water Conservation',
  'Aging Population', 'Remote Work', 'Supply Chain', 'Small Business Support',
  'Language Barriers', 'Digital Literacy', 'Accessibility', 'Mental Wellness'
];

interface GeneratedIdea {
  id: string;
  title: string;
  category: string;
  primaryTech: string;
  secondaryTech: string;
  problem: string;
  targetAudience: string;
  difficulty: string;
  timeframe: string;
  teamSize: number;
  features: string[];
  monetization: string;
  noveltyScore: number;
  marketPotential: number;
  description: string;
  generatedAt: string;
}

function generateIdea(): GeneratedIdea {
  const category = ideaCategories[Math.floor(Math.random() * ideaCategories.length)];
  const primaryTech = technologies[Math.floor(Math.random() * technologies.length)];
  const secondaryTech = technologies[Math.floor(Math.random() * technologies.length)];
  const problem = problems[Math.floor(Math.random() * problems.length)];
  const targetAudience = ['Students', 'Professionals', 'Small Businesses', 'Non-profits', 'Government', 'Enterprises'][Math.floor(Math.random() * 6)];
  
  const ideaTemplates = [
    `AI-powered ${category.toLowerCase()} solution using ${primaryTech} and ${secondaryTech} to address ${problem.toLowerCase()} for ${targetAudience.toLowerCase()}`,
    `${category} platform leveraging ${primaryTech} to revolutionize ${problem.toLowerCase()} with focus on ${targetAudience.toLowerCase()}`,
    `Innovative ${category.toLowerCase()} application combining ${primaryTech} and ${secondaryTech} to solve ${problem.toLowerCase()} challenges`,
    `${primaryTech}-driven ${category.toLowerCase()} system designed to transform ${problem.toLowerCase()} for ${targetAudience.toLowerCase()}`,
    `Next-generation ${category.toLowerCase()} solution using ${primaryTech} to tackle ${problem.toLowerCase()} with innovative approach`
  ];
  
  const title = ideaTemplates[Math.floor(Math.random() * ideaTemplates.length)];
  
  const difficulty = ['Beginner', 'Intermediate', 'Advanced', 'Expert'][Math.floor(Math.random() * 4)];
  const timeframe = ['24 hours', '48 hours', '1 week', '2 weeks'][Math.floor(Math.random() * 4)];
  const teamSize = Math.floor(Math.random() * 4) + 1;
  
  const features = [
    `Real-time ${primaryTech} integration`,
    `AI-powered analytics dashboard`,
    `Scalable cloud infrastructure`,
    `Mobile-first responsive design`,
    `Advanced data visualization`,
    `Secure authentication system`,
    `API-first architecture`,
    `Machine learning recommendations`,
    `Blockchain-based verification`,
    `IoT device connectivity`
  ].slice(0, Math.floor(Math.random() * 4) + 2);
  
  const monetization = [
    'Freemium model with premium features',
    'Subscription-based service',
    'Transaction fees',
    'Enterprise licensing',
    'API monetization',
    'Data insights as service',
    'Marketplace commission',
    'Advertising platform'
  ][Math.floor(Math.random() * 8)];
  
  return {
    id: Math.random().toString(36).substr(2, 9),
    title: title.charAt(0).toUpperCase() + title.slice(1),
    category,
    primaryTech,
    secondaryTech,
    problem,
    targetAudience,
    difficulty,
    timeframe,
    teamSize,
    features,
    monetization,
    noveltyScore: Math.floor(Math.random() * 30) + 70, // 70-100 novelty score
    marketPotential: Math.floor(Math.random() * 30) + 70, // 70-100 market potential
    description: `A cutting-edge ${category.toLowerCase()} solution that leverages ${primaryTech} and ${secondaryTech} to address critical ${problem.toLowerCase()} challenges. This innovative approach targets ${targetAudience.toLowerCase()} with a focus on scalability, user experience, and real-world impact.`,
    generatedAt: new Date().toISOString()
  };
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const count = Math.min(parseInt(searchParams.get('count') || '5'), 10);
  const category = searchParams.get('category');
  const difficulty = searchParams.get('difficulty');
  
  try {
    const ideas = [];
    
    for (let i = 0; i < count; i++) {
      const idea = generateIdea();
      
      // Apply filters if provided
      if (category && idea.category !== category) {
        idea.category = category;
        idea.title = idea.title.replace(/^[^,]+/, `${category} solution`);
      }
      
      if (difficulty && idea.difficulty !== difficulty) {
        idea.difficulty = difficulty;
      }
      
      ideas.push(idea);
    }
    
    // Sort by novelty score
    ideas.sort((a, b) => b.noveltyScore - a.noveltyScore);
    
    return NextResponse.json({ 
      ideas,
      categories: ideaCategories,
      totalGenerated: ideas.length
    });
    
  } catch (error) {
    console.error('AI Ideas generation error:', error);
    
    // Return fallback ideas
    const fallbackIdeas = [
      {
        id: 'fallback-1',
        title: "AI-Powered Learning Assistant for Students",
        category: "Education",
        primaryTech: "Python",
        secondaryTech: "TensorFlow",
        problem: "Education Inequality",
        targetAudience: "Students",
        difficulty: "Intermediate",
        timeframe: "48 hours",
        teamSize: 3,
        features: ["Personalized learning paths", "Real-time progress tracking", "AI tutor integration"],
        monetization: "Freemium model with premium features",
        noveltyScore: 85,
        marketPotential: 90,
        description: "An intelligent educational platform that adapts to individual learning styles and provides personalized assistance.",
        generatedAt: new Date().toISOString()
      },
      {
        id: 'fallback-2',
        title: "Blockchain-Based Supply Chain Tracker",
        category: "Blockchain",
        primaryTech: "Smart Contracts",
        secondaryTech: "IoT",
        problem: "Supply Chain",
        targetAudience: "Small Businesses",
        difficulty: "Advanced",
        timeframe: "1 week",
        teamSize: 4,
        features: ["Real-time tracking", "Immutable records", "Smart contract automation"],
        monetization: "Transaction fees",
        noveltyScore: 88,
        marketPotential: 82,
        description: "A transparent supply chain management system using blockchain technology for enhanced trust and efficiency.",
        generatedAt: new Date().toISOString()
      }
    ];
    
    return NextResponse.json({ 
      ideas: fallbackIdeas,
      categories: ideaCategories,
      totalGenerated: fallbackIdeas.length
    });
  }
}
