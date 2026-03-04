import { Link } from 'react-router-dom';
import { Compass, Facebook, Instagram, Twitter, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-300 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <Compass className="w-8 h-8 text-primary-400" />
                            <span className="text-xl font-bold font-heading text-white">TravelFlow</span>
                        </div>
                        <p className="text-sm leading-relaxed">
                            Discover unforgettable journeys and explore the world with TravelFlow. We provide the best travel experiences tailored just for you.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-4 text-lg">Quick Links</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
                            <li><Link to="/trips" className="hover:text-white transition-colors">Destinations</Link></li>
                            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                            <li><a href="https://www.icicilombard.com/travel-insurance?utm_source=google_search&utm_medium=CPC&utm_campaign=Travel_Search_Generic_Jun24&utm_adgroup=&utm_keyword=get%20travel%20insurance%20online&utm_device=c&utm_ad=701849593434&utm_placement=&utm_network=g&utm_matchtype=e&gad_source=1&gad_campaignid=21367868849&gbraid=0AAAAADqKtDEyEx8XpM0mUI-kc2oLvPevv&gclid=Cj0KCQiA18DMBhDeARIsABtYwT2tX5Cakt01_PcMVK6gv_GplYqKIkatYotoCZ49nfnf16lIzWkb2yoaAoFSEALw_wcB" className="hover:text-white transition-colors">Travel Insurance</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-4 text-lg">Contact Us</h4>
                        <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2 px-0">
                                <Mail className="w-4 h-4" /> support@travelflow.com
                            </li>
                            <li>123 Travel Street, Bengaluru City</li>
                            <li>(+91) 63639 04697</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-4 text-lg">Follow Us</h4>
                        <div className="flex gap-4">
                            <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-primary-600 transition-all">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-primary-600 transition-all">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-primary-600 transition-all">
                                <Twitter className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-slate-800 mt-12 pt-8 text-center text-xs">
                    <p>&copy; {new Date().getFullYear()} TravelFlow. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
