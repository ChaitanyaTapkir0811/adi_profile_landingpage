import Hero from '../components/Hero';
import VideoShowcase from '../components/VideoShowcase';

export default function Home() {
    return (
        <div className="w-full flex flex-col -mt-20">
            {/* -mt-20 offsets the navbar padding so Hero goes full bleed */}
            <Hero />
            <VideoShowcase />
        </div>
    );
}
