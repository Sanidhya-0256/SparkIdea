import { Sparkles } from 'lucide-react';

export default function Logo() {
    return (
        <div className="flex items-center gap-2 group cursor-pointer animate-fade-in">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-purple-500/50 transition-all duration-500 transform group-hover:rotate-12">
                <Sparkles className="text-white w-6 h-6" />
            </div>
            <span className="font-bold text-xl tracking-tight gradient-text">SparkIdea</span>
        </div>
    );
}
