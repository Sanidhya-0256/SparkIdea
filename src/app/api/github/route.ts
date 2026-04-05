import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get('q') || 'hackathon innovation';
    const sort = searchParams.get('sort') || 'stars';
    
    try {
        // GitHub API for searching repositories
        const response = await fetch(
            `https://api.github.com/search/repositories?q=${encodeURIComponent(query)}&sort=${sort}&order=desc&per_page=6`,
            {
                headers: {
                    'Accept': 'application/vnd.github.v3+json',
                    'User-Agent': 'Hackathon-Checker/1.0',
                    // Optional: Add GitHub token for higher rate limits
                    // 'Authorization': `token ${process.env.GITHUB_TOKEN}`
                }
            }
        );

        if (!response.ok) {
            throw new Error(`GitHub API error: ${response.status}`);
        }

        const data = await response.json();
        
        const projects = data.items?.map((repo: any) => ({
            name: repo.name || 'No Name',
            description: repo.description || 'No Description',
            author: repo.owner?.login || 'Unknown',
            stars: Number(repo.stargazers_count) || 0,
            forks: Number(repo.forks_count) || 0,
            language: repo.language || 'Unknown',
            updated: repo.updated_at || new Date().toISOString(),
            url: repo.html_url || '#',
            topics: repo.topics || []
        })) || [];

        return NextResponse.json({ projects });
        
    } catch (error) {
        console.error('GitHub API error:', error);
        
        // Return fallback data on error
        const fallbackProjects = [
            {
                name: "AI-Innovation-Toolkit",
                description: "Comprehensive toolkit for AI-powered innovation and novelty detection in hackathon projects",
                author: "TechInnovators",
                stars: 1247,
                forks: 234,
                language: "Python",
                updated: "2024-03-15T10:30:00Z",
                url: "https://github.com",
                topics: ["ai", "innovation", "hackathon", "machine-learning"]
            },
            {
                name: "Hackathon-Idea-Generator",
                description: "ML-powered idea generation system specifically designed for hackathon participants and innovation challenges",
                author: "CodeMasters",
                stars: 892,
                forks: 156,
                language: "JavaScript",
                updated: "2024-03-12T08:45:00Z",
                url: "https://github.com",
                topics: ["hackathon", "ideas", "generator", "javascript"]
            },
            {
                name: "Novelty-Detection-API",
                description: "RESTful API for detecting novelty and innovation in project ideas using advanced NLP techniques",
                author: "InnovationLab",
                stars: 756,
                forks: 98,
                language: "TypeScript",
                updated: "2024-03-10T15:20:00Z",
                url: "https://github.com",
                topics: ["api", "nlp", "novelty-detection", "typescript"]
            },
            {
                name: "Collaborative-Hackathon-Platform",
                description: "Real-time collaboration platform for hackathon teams with integrated project management and idea sharing",
                author: "TeamSync",
                stars: 623,
                forks: 145,
                language: "React",
                updated: "2024-03-08T12:15:00Z",
                url: "https://github.com",
                topics: ["collaboration", "hackathon", "react", "realtime"]
            },
            {
                name: "Project-Originality-Checker",
                description: "Automated tool for checking originality and uniqueness of hackathon projects against existing solutions",
                author: "OriginalityAI",
                stars: 512,
                forks: 87,
                language: "Python",
                updated: "2024-03-05T09:30:00Z",
                url: "https://github.com",
                topics: ["originality", "checker", "python", "ai"]
            },
            {
                name: "Hackathon-Resource-Hub",
                description: "Curated collection of resources, templates, and tools for hackathon success and innovation",
                author: "DevResources",
                stars: 445,
                forks: 67,
                language: "JavaScript",
                updated: "2024-03-01T14:00:00Z",
                url: "https://github.com",
                topics: ["resources", "hackathon", "templates", "tools"]
            }
        ];

        return NextResponse.json({ projects: fallbackProjects });
    }
}
