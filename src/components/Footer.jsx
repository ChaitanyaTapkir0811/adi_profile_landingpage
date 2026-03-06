import { FaInstagram, FaTwitter, FaYoutube, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-surface border-t border-white/5 py-3 mt-4">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-3">
                    <div className="text-lg font-bold tracking-tighter text-white">
                        ADI<span className="text-primary">TYA</span>
                    </div>

                    <div className="flex space-x-5 text-textSecondary">
                        <a href="#" className="hover:text-primary transition-colors"><FaInstagram size={17} /></a>
                        <a href="#" className="hover:text-primary transition-colors"><FaTwitter size={17} /></a>
                        <a href="#" className="hover:text-primary transition-colors"><FaYoutube size={17} /></a>
                        <a href="#" className="hover:text-primary transition-colors"><FaEnvelope size={17} /></a>
                    </div>
                </div>

                <div className="mt-2 pt-2 border-t border-white/5 text-xs flex flex-col md:flex-row justify-between items-center gap-1">
                    <p style={{ color: '#c5a358' }}>&copy; {new Date().getFullYear()} Aditya Shete. All rights reserved.</p>
                    <div className="flex space-x-4 justify-center">
                        <a href="#" style={{ color: '#c5a358' }} className="hover:opacity-80 transition-opacity">Privacy Policy</a>
                        <a href="#" style={{ color: '#c5a358' }} className="hover:opacity-80 transition-opacity">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
