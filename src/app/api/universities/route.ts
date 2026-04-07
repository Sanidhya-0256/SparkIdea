import { NextResponse } from 'next/server';

const GLOBAL_UNIVERSITIES = [
    // United States
    "Massachusetts Institute of Technology (MIT)",
    "Stanford University",
    "Harvard University",
    "California Institute of Technology (Caltech)",
    "University of Chicago",
    "Princeton University",
    "Yale University",
    "Columbia University",
    "University of Pennsylvania",
    "Cornell University",
    "University of California, Berkeley",
    "University of California, Los Angeles (UCLA)",
    "University of Michigan",
    "Northwestern University",
    "Duke University",
    "Brown University",
    "Vanderbilt University",
    "Rice University",
    "Washington University in St. Louis",
    "University of Notre Dame",
    "Carnegie Mellon University",
    "Georgia Institute of Technology",
    "University of Texas at Austin",
    "University of Southern California",
    "New York University (NYU)",
    
    // United Kingdom
    "University of Oxford",
    "University of Cambridge",
    "Imperial College London",
    "University College London (UCL)",
    "University of Edinburgh",
    "University of Manchester",
    "King's College London",
    "London School of Economics and Political Science",
    "University of Bristol",
    "University of Warwick",
    "University of Glasgow",
    "University of Birmingham",
    "University of Sheffield",
    "University of Leeds",
    "University of Southampton",
    
    // Canada
    "University of Toronto",
    "University of British Columbia",
    "McGill University",
    "University of Alberta",
    "Université de Montréal",
    "McMaster University",
    "University of Waterloo",
    "University of Calgary",
    "Western University",
    "Queen's University",
    
    // Australia
    "University of Melbourne",
    "University of Sydney",
    "Australian National University",
    "University of New South Wales (UNSW)",
    "University of Queensland",
    "Monash University",
    "University of Western Australia",
    "University of Adelaide",
    
    // Singapore
    "National University of Singapore (NUS)",
    "Nanyang Technological University (NTU)",
    "Singapore Management University",
    
    // Japan
    "University of Tokyo",
    "Kyoto University",
    "Tokyo Institute of Technology",
    "Osaka University",
    "Tohoku University",
    "Nagoya University",
    "Hokkaido University",
    "Kyushu University",
    
    // China
    "Tsinghua University",
    "Peking University",
    "Fudan University",
    "Shanghai Jiao Tong University",
    "Zhejiang University",
    "University of Science and Technology of China",
    "Nanjing University",
    
    // Hong Kong
    "University of Hong Kong (HKU)",
    "Hong Kong University of Science and Technology (HKUST)",
    "Chinese University of Hong Kong (CUHK)",
    "City University of Hong Kong",
    
    // South Korea
    "Seoul National University",
    "Korea Advanced Institute of Science and Technology (KAIST)",
    "Pohang University of Science and Technology (POSTECH)",
    "Yonsei University",
    "Korea University",
    
    // Germany
    "Technical University of Munich",
    "Ludwig Maximilian University of Munich",
    "Heidelberg University",
    "Humboldt University of Berlin",
    "Free University of Berlin",
    "Technical University of Berlin",
    "University of Hamburg",
    "University of Cologne",
    "Goethe University Frankfurt",
    "RWTH Aachen University",
    
    // France
    "Université PSL (Paris Sciences & Lettres)",
    "École Polytechnique",
    "Sorbonne University",
    "Paris-Saclay University",
    "École Normale Supérieure de Paris",
    "Aix-Marseille University",
    "University of Paris",
    
    // Netherlands
    "Delft University of Technology",
    "University of Amsterdam",
    "Utrecht University",
    "Leiden University",
    "Wageningen University & Research",
    "Erasmus University Rotterdam",
    
    // Switzerland
    "ETH Zurich",
    "École Polytechnique Fédérale de Lausanne (EPFL)",
    "University of Zurich",
    "University of Geneva",
    
    // Sweden
    "Lund University",
    "Uppsala University",
    "KTH Royal Institute of Technology",
    "Stockholm University",
    "Chalmers University of Technology",
    
    // Denmark
    "University of Copenhagen",
    "Technical University of Denmark",
    "Aarhus University",
    "Aalborg University",
    
    // Norway
    "University of Oslo",
    "Norwegian University of Science and Technology (NTNU)",
    "University of Bergen",
    
    // Finland
    "University of Helsinki",
    "Aalto University",
    "University of Turku",
    
    // India
    "Indian Institute of Technology Bombay (IIT Bombay)",
    "Indian Institute of Technology Delhi (IIT Delhi)",
    "Indian Institute of Technology Madras (IIT Madras)",
    "Indian Institute of Technology Kanpur (IIT Kanpur)",
    "Indian Institute of Technology Kharagpur (IIT Kharagpur)",
    "Indian Institute of Technology Roorkee (IIT Roorkee)",
    "Indian Institute of Technology Guwahati (IIT Guwahati)",
    "Indian Institute of Technology Hyderabad (IIT Hyderabad)",
    "Indian Institute of Technology Indore (IIT Indore)",
    "Indian Institute of Technology Ropar (IIT Ropar)",
    "Indian Institute of Technology Gandhinagar (IIT Gandhinagar)",
    "Indian Institute of Technology Mandi (IIT Mandi)",
    "Indian Institute of Technology Patna (IIT Patna)",
    "Indian Institute of Technology Bhubaneswar (IIT Bhubaneswar)",
    "Indian Institute of Technology Jodhpur (IIT Jodhpur)",
    "Indian Institute of Technology Ropar (IIT Ropar)",
    "Indian Institute of Technology Palakkad (IIT Palakkad)",
    "Indian Institute of Technology Tirupati (IIT Tirupati)",
    "Indian Institute of Technology Dharwad (IIT Dharwad)",
    "Indian Institute of Technology Bhilai (IIT Bhilai)",
    "Indian Institute of Technology Jammu (IIT Jammu)",
    "Indian Institute of Technology Goa (IIT Goa)",
    "Indian Institute of Science (IISc)",
    "Jawaharlal Nehru University (JNU)",
    "University of Delhi",
    "Banaras Hindu University (BHU)",
    "University of Mumbai",
    "University of Calcutta",
    "Anna University",
    "Manipal Academy of Higher Education",
    "Vellore Institute of Technology (VIT)",
    "Amrita Vishwa Vidyapeetham",
    "Jamia Millia Islamia",
    "Aligarh Muslim University",
    "University of Hyderabad",
    "Savitribai Phule Pune University",
    "Christ University",
    "Symbiosis International (Deemed University)",
    
    // Brazil
    "University of São Paulo",
    "University of Campinas",
    "Federal University of Rio de Janeiro",
    "Federal University of Minas Gerais",
    "Federal University of Rio Grande do Sul",
    
    // Mexico
    "National Autonomous University of Mexico (UNAM)",
    "Tecnológico de Monterrey",
    "National Polytechnic Institute",
    
    // Argentina
    "University of Buenos Aires",
    
    // Chile
    "Pontifical Catholic University of Chile",
    "University of Chile",
    
    // South Africa
    "University of Cape Town",
    "University of the Witwatersrand",
    "Stellenbosch University",
    
    // Egypt
    "Cairo University",
    "American University in Cairo",
    "Alexandria University",
    
    // Nigeria
    "University of Ibadan",
    "University of Lagos",
    "Obafemi Awolowo University",
    
    // Kenya
    "University of Nairobi",
    "Kenyatta University",
    "Moi University",
    
    // Ghana
    "University of Ghana",
    "Kwame Nkrumah University of Science and Technology",
    
    // Israel
    "Technion - Israel Institute of Technology",
    "Hebrew University of Jerusalem",
    "Tel Aviv University",
    "Weizmann Institute of Science",
    
    // Turkey
    "Boaziçi University",
    "Middle East Technical University",
    "Istanbul Technical University",
    "Koç University",
    "Sabanc University",
    
    // Saudi Arabia
    "King Abdulaziz University",
    "King Saud University",
    "King Fahd University of Petroleum and Minerals",
    "Prince Sultan University",
    
    // UAE
    "United Arab Emirates University",
    "American University of Sharjah",
    "Khalifa University",
    
    // Malaysia
    "University of Malaya",
    "Universiti Kebangsaan Malaysia (UKM)",
    "Universiti Sains Malaysia (USM)",
    "Universiti Putra Malaysia (UPM)",
    
    // Thailand
    "Chulalongkorn University",
    "Mahidol University",
    "Thammasat University",
    
    // Indonesia
    "University of Indonesia",
    "Bandung Institute of Technology",
    "Gadjah Mada University",
    
    // Philippines
    "University of the Philippines",
    "Ateneo de Manila University",
    "De La Salle University",
    
    // New Zealand
    "University of Auckland",
    "University of Otago",
    "Victoria University of Wellington",
    "University of Canterbury",
    
    // Ireland
    "Trinity College Dublin",
    "University College Dublin",
    "National University of Ireland Galway",
    "University College Cork",
    
    // Belgium
    "KU Leuven",
    "Ghent University",
    "University of Brussels",
    "University of Antwerp",
    
    // Austria
    "University of Vienna",
    "Vienna University of Technology",
    "University of Graz",
    "University of Innsbruck",
    
    // Greece
    "National and Kapodistrian University of Athens",
    "Aristotle University of Thessaloniki",
    "National Technical University of Athens",
    
    // Portugal
    "University of Lisbon",
    "University of Porto",
    "NOVA University Lisbon",
    
    // Spain
    "University of Barcelona",
    "Autonomous University of Barcelona",
    "Complutense University of Madrid",
    "Autonomous University of Madrid",
    "Technical University of Madrid",
    
    // Italy
    "University of Bologna",
    "Sapienza University of Rome",
    "University of Milan",
    "Polytechnic University of Milan",
    "University of Padua",
    
    // Poland
    "University of Warsaw",
    "Jagiellonian University",
    "Warsaw University of Technology",
    
    // Czech Republic
    "Charles University",
    "Czech Technical University in Prague",
    
    // Hungary
    "Eötvös Loránd University",
    "Budapest University of Technology and Economics",
    
    // Romania
    "University of Bucharest",
    "Babe-Bolyai University",
    
    // Russia
    "Lomonosov Moscow State University",
    "Saint Petersburg State University",
    "Bauman Moscow State Technical University",
    
    // Ukraine
    "Taras Shevchenko National University of Kyiv",
    "National Technical University of Ukraine 'Igor Sikorsky Kyiv Polytechnic Institute'",
    
    // Pakistan
    "National University of Sciences and Technology (NUST)",
    "Lahore University of Management Sciences (LUMS)",
    "Aga Khan University",
    
    // Bangladesh
    "University of Dhaka",
    "Bangladesh University of Engineering and Technology",
    "North South University",
    
    // Sri Lanka
    "University of Colombo",
    "University of Peradeniya",
    "University of Moratuwa",
    
    // Nepal
    "Tribhuvan University",
    "Kathmandu University",
    
    // Other notable universities
    "University of Iceland",
    "University of Cyprus",
    "University of Malta",
    "University of Luxembourg"
];

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get('q')?.toLowerCase() || '';

    const results = GLOBAL_UNIVERSITIES.filter(uni => 
        uni.toLowerCase().includes(query)
    ).slice(0, 10);

    return NextResponse.json(results);
}
