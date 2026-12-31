'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { useContent } from '@/context/ContentContext';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const { t, language } = useLanguage();
  const { content } = useContent();
  const [logoError, setLogoError] = useState(false);
  const isMr = language === 'mr';

  const blogUrl = content?.blogLinkedInUrl || 'https://www.linkedin.com/company/swayamurja-renewable-energy-pvt-ltd/';
  const contactPhone = content?.companyContact?.phone || '+91 92721 00623';
  const contactTelHref = contactPhone.replace(/[^+0-9]/g, '');
  const contactEmail = content?.companyContact?.email || 'crm@swayamurja.com';
  const contactAddressEn =
    content?.companyContact?.address ||
    'T9, A-1001, Brahma Business Park, New Kalyani Nagar, Wadgaon Sheri, Pune, Maharashtra 411014';

  const defaultDesc = isMr 
    ? 'स्वयम्ऊर्जा ही महाराष्ट्रातील अग्रगण्य स्वच्छ ऊर्जा EPC कंपनी असून रूफटॉप, ग्राउंड-माउंटेड सोलर पार्क, पवन आणि बॅटरी स्टोरेज प्रकल्पांमध्ये कार्यरत आहे.'
    : 'SwayamUrja Renewable Energy Pvt. Ltd. is Maharashtra’s leading clean-tech EPC company delivering residential rooftop solar, ground-mounted solar parks, wind hybrid installations, and battery energy storage.';

  const extraServicesLine = isMr
    ? 'तसेच ग्रीन हायड्रोजन, ड्रोन व GIS सेवांमधील सर्वसमावेशक उपाय.'
    : 'Green Hydrogen, Drone & GIS Services.';

  const companyBio = defaultDesc;

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-emerald-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center group"
              aria-label="SwayamUrja Renewable Energy Pvt. Ltd."
            >
              {!logoError ? (
                <div className="bg-white px-4 py-2.5 rounded-xl border border-white/15 inline-flex items-center shadow-sm">
                  <Image
                    src="/assets/logo.webp"
                    alt="SwayamUrja Renewable Energy Pvt. Ltd."
                    width={248}
                    height={52}
                    style={{
                      objectFit: 'contain',
                      width: '248px',
                      height: '52px',
                      display: 'block',
                    }}
                    unoptimized
                    onError={() => setLogoError(true)}
                  />
                </div>
              ) : (
                <span className="font-extrabold text-2xl text-white font-['Outfit']">
                  Swayam<span className="text-amber-400">Urja</span>
                </span>
              )}
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              {companyBio}
            </p>
            <p className="text-emerald-400 text-sm font-semibold leading-relaxed max-w-sm">
              {extraServicesLine}
            </p>
            <div className="pt-2 text-xs text-slate-400 space-y-1">
              <p>PM Surya Ghar Empaneled Vendor | ISO 9001:2015 by TÜV SÜD</p>
              <p className="text-slate-500">Registered Office: Pune, Maharashtra</p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-normal font-['Outfit']">
              {isMr ? 'जलद दुवे' : 'Quick Navigation'}
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link href="/about-us" className="hover:text-amber-400 transition-colors">{isMr ? 'आमच्याबद्दल' : 'About Us'}</Link></li>
              <li><Link href="/about-us#about-downloads" className="hover:text-amber-400 transition-colors">{isMr ? 'कंपनी प्रोफाइल व ब्रोशर' : 'Company Profile & Brochures'}</Link></li>
              <li><Link href="/#calculator" className="hover:text-amber-400 transition-colors">{t('nav_calc')}</Link></li>
              <li><Link href="/#services" className="hover:text-amber-400 transition-colors">{t('nav_services')}</Link></li>
              <li><Link href="/#projects" className="hover:text-amber-400 transition-colors">{t('nav_projects')}</Link></li>
              <li><Link href="/gallery" className="hover:text-amber-400 transition-colors">{isMr ? 'फोटो गॅलरी (Gallery)' : 'Photo Gallery'}</Link></li>
              <li><Link href="/solar-guide" className="hover:text-amber-400 transition-colors">{isMr ? 'सोलर मार्गदर्शक (Solar Guide)' : 'Solar Guide & Articles'}</Link></li>
              <li>
                <a href={blogUrl} target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors inline-flex items-center gap-1">
                  <span>{isMr ? 'ब्लॉग (LinkedIn)' : 'Solar Blog (LinkedIn)'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li><Link href="/#careers" className="hover:text-amber-400 transition-colors">{t('nav_careers')}</Link></li>
              <li><Link href="/#contact" className="hover:text-amber-400 transition-colors">{t('nav_contact')}</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-amber-400 transition-colors">{isMr ? 'गोपनीयता धोरण (DPDP)' : 'Privacy Policy (DPDP)'}</Link></li>
              <li><Link href="/terms-and-conditions" className="hover:text-amber-400 transition-colors">{isMr ? 'अटी व शर्ती' : 'Terms & Conditions'}</Link></li>
            </ul>
          </div>

          {/* Government Hub */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-normal font-['Outfit']">
              {isMr ? 'सरकारी योजना' : 'Government Portals'}
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a href="https://pmsuryaghar.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 flex items-center gap-1">
                  PM Surya Ghar Portal <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a href="https://mnre.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 flex items-center gap-1">
                  MNRE India <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a href="https://www.mahadiscom.in" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 flex items-center gap-1">
                  MSEDCL Net Metering <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>

            {/* Company Social Media Links */}
            <div className="pt-4 border-t border-slate-800 space-y-2.5">
              <h4 className="text-white font-bold text-sm tracking-normal font-['Outfit']">
                {isMr ? 'सोशल मीडिया' : 'Follow SwayamUrja'}
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li>
                  <a
                    href={blogUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-amber-400 flex items-center gap-2.5 transition-colors group"
                  >
                    <span className="w-7 h-7 rounded-lg bg-[#0A66C2]/15 border border-[#0A66C2]/35 text-[#38bdf8] group-hover:bg-[#0A66C2] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
                      </svg>
                    </span>
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.youtube.com/@SwayamUrja"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-amber-400 flex items-center gap-2.5 transition-colors group"
                  >
                    <span className="w-7 h-7 rounded-lg bg-[#FF0000]/15 border border-[#FF0000]/35 text-[#f87171] group-hover:bg-[#FF0000] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                      </svg>
                    </span>
                    <span>YouTube</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.facebook.com/swayamurja"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-amber-400 flex items-center gap-2.5 transition-colors group"
                  >
                    <span className="w-7 h-7 rounded-lg bg-[#1877F2]/15 border border-[#1877F2]/35 text-[#60a5fa] group-hover:bg-[#1877F2] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                      </svg>
                    </span>
                    <span>Facebook</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/swayamurja"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-amber-400 flex items-center gap-2.5 transition-colors group"
                  >
                    <span className="w-7 h-7 rounded-lg bg-pink-500/15 border border-pink-500/35 text-pink-400 group-hover:bg-gradient-to-tr group-hover:from-amber-500 group-hover:via-pink-500 group-hover:to-purple-600 group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                      </svg>
                    </span>
                    <span>Instagram</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-normal font-['Outfit']">
              {isMr ? 'पुणे मुख्य कार्यालय' : 'Pune Headquarters'}
            </h4>
            <div className="space-y-2.5 text-sm text-slate-400">
              <a
                href="https://www.google.com/maps/search/?api=1&query=SwayamUrja+Renewable+Energy+Brahma+Business+Park+New+Kalyani+Nagar+Wadgaon+Sheri+Pune+Maharashtra+411014"
                target="_blank"
                rel="noopener noreferrer"
                title={isMr ? 'गुगल मॅप्सवर स्थान पहा' : 'Open Pune Headquarters on Google Maps'}
                className="flex items-start gap-2.5 group hover:text-white transition-colors"
              >
                <MapPin className="w-4 h-4 text-emerald-500 group-hover:text-amber-400 shrink-0 mt-1 transition-colors" />
                <span className="leading-relaxed group-hover:underline underline-offset-2">
                  {isMr 
                    ? 'टी९, ए-१००१, ब्रह्मा बिझनेस पार्क, न्यू कल्याणी नगर, वडगाव शेरी, पुणे, महाराष्ट्र ४११०१४'
                    : contactAddressEn
                  }
                </span>
              </a>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-500 shrink-0" />
                <a href={`tel:${contactTelHref}`} className="hover:text-white">{contactPhone}</a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-emerald-500 shrink-0" />
                <a href={`mailto:${contactEmail}`} className="hover:text-white">{contactEmail}</a>
              </div>
              <div className="flex items-center gap-2.5 text-sm">
                <Mail className="w-4 h-4 text-emerald-500 shrink-0" />
                <span className="text-emerald-400 font-bold">HR:</span>
                <a href="mailto:hr@swayamurja.com" className="font-bold text-slate-200 hover:text-amber-400 transition-colors">
                  hr@swayamurja.com
                </a>
              </div>

              {/* Satara Regional Branch */}
              <div className="pt-2 border-t border-slate-800 text-xs">
                <span className="text-amber-400 font-bold block mb-1">
                  {isMr ? 'सातारा / कराड विभागीय कार्यालय:' : 'Satara / Karad Branch:'}
                </span>
                <span className="text-slate-400 block leading-tight">
                  {isMr
                    ? 'ऑफिस क्र. ६, जीएसजे क्रिस्टल बिल्डिंग, पाटण रोड - ४१५१०९, ता. कराड, जि. सातारा'
                    : 'Office No. 6, GSJ Chrystal Building, Patan Road - 415109, Tal Karad, District Satara'}
                </span>
                <span className="text-slate-400 flex items-center gap-1.5 mt-1 tabular-nums">
                  <Phone className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>96897-23627 / 99758-73722</span>
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar with Real Legal Credentials */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <p>© {new Date().getFullYear()} SwayamUrja Renewable Energy Pvt. Ltd. All rights reserved.</p>
            <p className="text-[11px] text-slate-400 font-mono">
              CIN: U43219PN2023PTC220327 &nbsp;|&nbsp; GSTIN: 27ABKCS7507GIZ2 &nbsp;|&nbsp; ISO 9001:2015 by TÜV SÜD
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/privacy-policy" className="hover:text-amber-400 transition-colors">
              {isMr ? 'गोपनीयता धोरण' : 'Privacy Policy'}
            </Link>
            <span className="text-slate-700">|</span>
            <Link href="/terms-and-conditions" className="hover:text-amber-400 transition-colors">
              {isMr ? 'अटी व शर्ती' : 'Terms & Conditions'}
            </Link>
            <span className="text-slate-700">|</span>
            <Link href="/privacy-policy#grievance-officer" className="hover:text-amber-400 transition-colors">
              {isMr ? 'तक्रार निवारण अधिकारी' : 'Grievance Officer'}
            </Link>
            <span className="text-slate-700">|</span>
            <span>
              Designed &amp; Engineered by{' '}
              <a
                href="https://www.sksoftechdigital.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-slate-300 hover:text-amber-400 underline underline-offset-2 transition-colors"
              >
                SK Softech &amp; Digital Marketing
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
