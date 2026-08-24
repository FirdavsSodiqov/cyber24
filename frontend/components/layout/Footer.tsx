import Link from "next/link";
import { FaTelegramPlane } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";
import { IoIosArrowRoundForward } from "react-icons/io";

const Footer = () => {
  return (
    <div className=''>
        <footer className='relative overflow-hidden border-t border-white/30 grain'>
            <div className="footer-container p-16 lg:py-20">
                <div className='grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12'>
                    <div className="lg:col-span-4 space-y-6">
                        <Link href="/">Cyber 24</Link>
                        <p className="relative mt-4 text-[#A9A5B8] transition-colors duration-300 text-muted-foreground max-w-xs leading-relaxed">Game zonelarni bron qilish va real vaqtdagi joylarni ko'rish uchun zamonaviy platforma. Toshkent bo'ylab eng yaxshi game zonelarni toping va osongina bron qiling.</p>
                        <div className="flex space-x-4">
                            <span className="bg-[#8B5CF6] rounded-[20px] p-1">
                            <a href="/instagram uchun" target="_blank" rel="noopener noreferrer" className="hover-scale" aria-label="Instagram">
                            <AiFillInstagram width={6} height={6} className="text-white opacity-70 hover:opacity-100 dark:hover:opacity-80 transition-all color:transparent"/>
                            </a>
                            </span>
                            <span className="bg-[#8B5CF6] rounded-[20px] p-1">
                            <a href="/telegram uchun" target="_blank" rel="noopener noreferrer" className="hover-scale" aria-label="Instagram">
                            <FaTelegramPlane  width={6} height={6} className="text-white opacity-70 hover:opacity-100 dark:hover:opacity-80 transition-all color:transparent"/>
                            </a>
                            </span>
                        </div>
                    </div>
                    <div className="lg:col-span-2 space-y-4">
                        <h3 className="text-sm font-bold tracking-wide uppercase text-foreground/60">Kompaniya</h3>
                        <ul className="space-y-3">
                            <li>
                                <a className="text-[#A9A5B8] hover:text-[#8B5CF6] text-muted-foreground hover:text-primary transition-colors duration-300 text-sm group inline-flex items-center gap-1" href="/">
                                Biz haqimizda
                                <IoIosArrowRoundForward className="lucide lucide-arrow-up-right w-3 h-3 opacity-0 gruop-hover:opacity-100 transition-opacity duration-300"/>
                                </a>
                            </li>
                            <li>
                                <a className="text-[#A9A5B8] hover:text-[#8B5CF6] text-muted-foreground hover:text-primary transition-colors duration-300 text-sm group inline-flex items-center gap-1" href="/">
                                Hamkorlar
                                <IoIosArrowRoundForward className="lucide lucide-arrow-up-right w-3 h-3 opacity-0 gruop-hover:opacity-100 transition-opacity duration-300"/>
                                </a>
                            </li>
                            <li>
                                <a className="text-[#A9A5B8] hover:text-[#8B5CF6] text-muted-foreground hover:text-primary transition-colors duration-300 text-sm group inline-flex items-center gap-1" href="/">
                                Tez-tez so'raladigan savollar
                                <IoIosArrowRoundForward className="lucide lucide-arrow-up-right w-3 h-3 opacity-0 gruop-hover:opacity-100 transition-opacity duration-300"/>
                                </a>
                            </li>
                            <li>
                                <a className="text-[#A9A5B8] hover:text-[#8B5CF6] text-muted-foreground hover:text-primary transition-colors duration-300 text-sm group inline-flex items-center gap-1" href="/">
                                Biz bilan bog'lanish
                                <IoIosArrowRoundForward className="lucide lucide-arrow-up-right w-3 h-3 opacity-0 gruop-hover:opacity-100 transition-opacity duration-300"/>
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div className="lg:col-span-2 space-y-4">
                        <h3 className="text-sm font-bold tracking-wide uppercase text-foreground/60">Resurslar</h3>
                        <ul className="space-y-3">
                            <li>
                                <a className="text-[#A9A5B8] hover:text-[#8B5CF6] text-muted-foreground hover:text-primary transition-colors duration-300 text-sm group inline-flex items-center gap-1" href="/">
                                Maxfiylik siyosati
                                <IoIosArrowRoundForward className="lucide lucide-arrow-up-right w-3 h-3 opacity-0 gruop-hover:opacity-100 transition-opacity duration-300"/>
                                </a>
                            </li>
                            <li>
                                <a className="text-[#A9A5B8] hover:text-[#8B5CF6] text-muted-foreground hover:text-primary transition-colors duration-300 text-sm group inline-flex items-center gap-1" href="/">
                                Foydalanish shartlari
                                <IoIosArrowRoundForward className="lucide lucide-arrow-up-right w-3 h-3 opacity-0 gruop-hover:opacity-100 transition-opacity duration-300"/>
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div className="lg:col-span-4 space-y-4">
                        <h3 className="text-sm font-sans font-bold tracking-wide uppercase text-foreground/60">Ilovani o'rnatish</h3>
                        <p className="text-muted-foreground text-sm leading-relaxed">Ilovamizni yuklab oling va Toshkentdagi game zonangizni bron qiling!</p>
                        <div className="flex flex-col space-y-3">
                            play market bn appstore uchun
                        </div>
                    </div>
                </div>
            </div>
            <div>

            </div>
        </footer>
    </div>
  )
}

export default Footer