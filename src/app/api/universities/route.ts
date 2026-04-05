import { NextResponse } from 'next/server';

const NIRF_UNIVERSITIES = [
    "Indian Institute of Science",
    "Jawaharlal Nehru University",
    "Jamia Millia Islamia",
    "Jadavpur University",
    "Banaras Hindu University",
    "Manipal Academy of Higher Education",
    "Amrita Vishwa Vidyapeetham",
    "Vellore Institute of Technology",
    "Aligarh Muslim University",
    "University of Hyderabad",
    "University of Delhi",
    "Calcutta University",
    "Saveetha Institute of Medical and Technical Sciences",
    "Anna University",
    "Siksha 'O' Anusandhan",
    "Kalinga Institute of Industrial Technology",
    "S. R. M. Institute of Science and Technology",
    "Bharathiar University",
    "Savitribai Phule Pune University",
    "Amity University",
    "Osmania University",
    "Shanmugha Arts Science Technology & Research Academy",
    "Panjab University",
    "Kerala University",
    "Andhra University",
    "Mysore University",
    "Alagappa University",
    "Madurai Kamaraj University",
    "Sathyabama Institute of Science and Technology",
    "Kalasalingam Academy of Research and Education",
    "Maharshi Dayanand University",
    "Koneru Lakshmaiah Education Foundation University",
    "Jamia Hamdard",
    "Cochin University of Science and Technology",
    "Annamalai University",
    "Thapar Institute of Engineering and Technology",
    "Birla Institute of Technology & Science - Pilani",
    "Nirma University",
    "Symbiosis International",
    "Chandigarh University",
    "Sri Venkateswara University",
    "Tezpur University",
    "Pondicherry University",
    "Shiv Nadar University",
    "Christ University",
    "Indian Institute of Technology Madras",
    "Indian Institute of Technology Delhi",
    "Indian Institute of Technology Bombay",
    "Indian Institute of Technology Kanpur",
    "Indian Institute of Technology Kharagpur",
    "Indian Institute of Technology Roorkee",
    "Indian Institute of Technology Guwahati",
    "National Institute of Technology Tiruchirappalli",
    "National Institute of Technology Karnataka"
];

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get('q')?.toLowerCase() || '';

    const results = NIRF_UNIVERSITIES.filter(uni => 
        uni.toLowerCase().includes(query)
    ).slice(0, 10);

    return NextResponse.json(results);
}
