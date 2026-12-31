'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useContent } from '@/context/ContentContext';
import {
  FolderGit2,
  MapPin,
  ExternalLink,
  Zap,
  Factory,
  Sun,
  GraduationCap,
  Home,
} from 'lucide-react';
import { CMSProject } from '@/lib/content-store';
import { ProjectLifecycleCategory } from '@/lib/types';

const FALLBACK_IMG = '/uploads/projects/krishna-vishwa-vidyapeeth-1000kw.jpg';

type ProjectSectorId = 'commercial_industrial' | 'utility' | 'institutional' | 'residential_community';

interface SectorDefinition {
  id: ProjectSectorId;
  titleEn: string;
  titleMr: string;
  subtitleEn: string;
  subtitleMr: string;
  badgeCls: string;
  icon: React.ComponentType<{ className?: string }>;
}

const PROJECT_SECTORS: SectorDefinition[] = [
  {
    id: 'commercial_industrial',
    titleEn: 'Commercial & Industrial (C&I)',
    titleMr: 'व्यावसायिक व औद्योगिक (C&I)',
    subtitleEn: 'Factories, manufacturing plants & hospitality rooftop solar',
    subtitleMr: 'कारखाने, उत्पादन युनिट्स आणि हॉस्पिटॅलिटी रूफटॉप सोलर',
    badgeCls: 'bg-amber-50 text-amber-800 border-amber-200',
    icon: Factory,
  },
  {
    id: 'utility',
    titleEn: 'Utility-Scale Solar Parks',
    titleMr: 'युटिलिटी-स्केल सोलर पार्क',
    subtitleEn: 'Megawatt-scale ground-mounted solar parks tied to 33kV grid',
    subtitleMr: '३३ केव्ही ग्रीडशी जोडलेले मेगावॅट क्षमतेचे ग्राउंड-माउंटेड सोलर पार्क',
    badgeCls: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    icon: Sun,
  },
  {
    id: 'institutional',
    titleEn: 'Institutional & Educational',
    titleMr: 'शैक्षणिक व संस्थात्मक प्रकल्प',
    subtitleEn: 'Universities, medical campuses & international schools',
    subtitleMr: 'विद्यापीठे, वैद्यकीय संकुले आणि शैक्षणिक संस्था',
    badgeCls: 'bg-sky-50 text-sky-800 border-sky-200',
    icon: GraduationCap,
  },
  {
    id: 'residential_community',
    titleEn: 'Housing Societies & Community',
    titleMr: 'गृहनिर्माण संस्था व सामाजिक प्रकल्प',
    subtitleEn: 'Net-metered society rooftops, homes & community trusts',
    subtitleMr: 'नेट-मीटरिंग हौसिंग सोसायट्या, निवासस्थाने आणि ट्रस्ट प्रकल्प',
    badgeCls: 'bg-teal-50 text-teal-800 border-teal-200',
    icon: Home,
  },
];

function normalizeProjectCategory(category?: string): ProjectLifecycleCategory {
  if (category === 'being_implemented' || category === 'pipeline') {
    return category;
  }
  return 'completed';
}

function classifyProjectSector(project: CMSProject): ProjectSectorId {
  const haystack = `${project.id} ${project.titleEn} ${project.highlightEn || ''} ${project.capacity}`.toLowerCase();

  if (
    haystack.includes('utility') ||
    haystack.includes('ground-mounted') ||
    haystack.includes('solar park') ||
    haystack.includes('mskvy') ||
    haystack.includes('13 mw')
  ) {
    return 'utility';
  }
  if (
    haystack.includes('university') ||
    haystack.includes('vidyapeeth') ||
    haystack.includes('school') ||
    haystack.includes('college') ||
    haystack.includes('institutional') ||
    haystack.includes('hospital')
  ) {
    return 'institutional';
  }
  if (
    haystack.includes('society') ||
    haystack.includes('residential') ||
    haystack.includes('temple') ||
    haystack.includes('community') ||
    haystack.includes('bungalow') ||
    haystack.includes('home')
  ) {
    return 'residential_community';
  }
  return 'commercial_industrial';
}

export const ProjectsGallery: React.FC = () => {
  const { language } = useLanguage();
  const { content } = useContent();
  const isMr = language === 'mr';

  const visibility = content?.projectTabsVisibility || {
    showBeingImplemented: false,
    showPipeline: false,
  };

  const [filter, setFilter] = useState<ProjectLifecycleCategory>('completed');

  // If an admin hides the currently selected tab, fall back cleanly to Projects Completed
  useEffect(() => {
    if (filter === 'being_implemented' && !visibility.showBeingImplemented) {
      setFilter('completed');
    } else if (filter === 'pipeline' && !visibility.showPipeline) {
      setFilter('completed');
    }
  }, [filter, visibility.showBeingImplemented, visibility.showPipeline]);

  const projects = useMemo(
    () =>
      (content?.projects || []).map((p) => ({
        ...p,
        category: normalizeProjectCategory(p.category),
      })),
    [content?.projects]
  );

  const tabs: { id: ProjectLifecycleCategory; label: string; enabled: boolean }[] = [
    {
      id: 'completed',
      label: isMr ? 'पूर्ण झालेले प्रकल्प' : 'Projects Completed',
      enabled: true,
    },
    {
      id: 'being_implemented',
      label: isMr ? 'सुरू असलेले प्रकल्प' : 'Projects Being Implemented',
      enabled: Boolean(visibility.showBeingImplemented),
    },
    {
      id: 'pipeline',
      label: isMr ? 'नियोजित प्रकल्प (Pipeline)' : 'Projects in Pipeline',
      enabled: Boolean(visibility.showPipeline),
    },
  ];

  const visibleTabs = tabs.filter((t) => t.enabled);
  const filtered = useMemo(
    () => projects.filter((p) => p.category === filter),
    [projects, filter]
  );

  const groupedBySector = useMemo(() => {
    return PROJECT_SECTORS.map((sector) => ({
      sector,
      items: filtered.filter((p) => classifyProjectSector(p) === sector.id),
    })).filter((group) => group.items.length > 0);
  }, [filtered]);

  const getCategoryBadgeLabel = (cat: ProjectLifecycleCategory) => {
    if (cat === 'being_implemented') {
      return isMr ? 'सुरू असलेले प्रकल्प' : 'Being Implemented';
    }
    if (cat === 'pipeline') {
      return isMr ? 'नियोजित प्रकल्प' : 'In Pipeline';
    }
    return isMr ? 'पूर्ण झालेला प्रकल्प' : 'Completed';
  };

  return (
    <section id="projects" className="py-18 sm:py-22 bg-[#f8faf9] relative scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Compact Header Badge + Lifecycle Tabs (No redundant Portfolio Title/Subtitle) */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-5">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold tracking-normal border border-emerald-200">
            <FolderGit2 className="w-3.5 h-3.5 text-emerald-700" />
            <span>{isMr ? 'आमचे प्रकल्प' : 'OUR PROJECTS'}</span>
          </div>

          <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
            {visibleTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`min-h-[44px] px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  filter === tab.id
                    ? 'bg-emerald-800 text-white shadow-md'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Sector-Grouped Project Rows */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-10 sm:p-14 text-center max-w-2xl mx-auto shadow-xs space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto border border-emerald-200">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-extrabold text-slate-900 font-['Outfit']">
              {isMr
                ? 'या श्रेणीतील प्रकल्प लवकरच अद्ययावत केले जातील'
                : 'Projects in This Stage Will Be Updated Soon'}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {isMr
                ? 'आमच्या सुरू असलेल्या व नियोजित प्रकल्पांच्या तपशीलांसाठी आमच्या अभियांत्रिकी टीमशी संपर्क साधा.'
                : 'Contact our EPC engineering team for details on our ongoing executions and upcoming project pipeline.'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href="#contact"
                className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs sm:text-sm transition-colors"
              >
                {isMr ? 'प्रकल्पासाठी चौकशी करा →' : 'Enquire With Our Team →'}
              </a>
              {filter !== 'completed' && (
                <button
                  type="button"
                  onClick={() => setFilter('completed')}
                  className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs sm:text-sm transition-colors cursor-pointer"
                >
                  {isMr ? 'पूर्ण झालेले प्रकल्प पहा' : 'View Projects Completed'}
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-12">
            {groupedBySector.map(({ sector, items }) => {
              const SectorIcon = sector.icon;
              return (
                <div key={sector.id} className="space-y-5">
                  {/* Sector Section Heading Row */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-slate-200/90">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${sector.badgeCls}`}
                      >
                        <SectorIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-['Outfit'] leading-tight">
                          {isMr ? sector.titleMr : sector.titleEn}
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {isMr ? sector.subtitleMr : sector.subtitleEn}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex w-fit items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-700 tabular-nums">
                      <span>{items.length}</span>
                      <span>
                        {isMr
                          ? 'प्रकल्प'
                          : items.length === 1
                          ? 'Project'
                          : 'Projects'}
                      </span>
                    </span>
                  </div>

                  {/* Sector Cards Row */}
                  <div
                    className={`grid grid-cols-1 gap-6 ${
                      items.length === 1
                        ? 'md:grid-cols-1 max-w-4xl'
                        : items.length === 2
                        ? 'md:grid-cols-2'
                        : 'md:grid-cols-2 lg:grid-cols-3'
                    }`}
                  >
                    {items.map((item: CMSProject) => {
                      const title = isMr ? item.titleMr || item.titleEn : item.titleEn;
                      const location = isMr ? item.locationMr || item.locationEn : item.locationEn;
                      const highlight = isMr
                        ? item.highlightMr || item.highlightEn
                        : item.highlightEn || item.highlightMr;
                      const isFeaturedSingle = items.length === 1;

                      return (
                        <div
                          key={item.id}
                          className={`bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-lg hover:border-emerald-300 transition-[box-shadow,border-color] duration-200 group ${
                            isFeaturedSingle
                              ? 'grid grid-cols-1 md:grid-cols-12'
                              : 'flex flex-col justify-between'
                          }`}
                        >
                          {/* Project Card Image */}
                          <div
                            className={`overflow-hidden relative bg-slate-200 ${
                              isFeaturedSingle
                                ? 'md:col-span-5 min-h-[220px] h-full'
                                : 'h-52 w-full'
                            }`}
                          >
                            <img
                              src={item.image || FALLBACK_IMG}
                              alt={title}
                              width={600}
                              height={400}
                              loading="lazy"
                              decoding="async"
                              onError={(e) => {
                                e.currentTarget.src = FALLBACK_IMG;
                              }}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute top-3.5 left-3.5">
                              <span className="text-[11px] font-bold tracking-normal px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-emerald-300 border border-slate-700">
                                {getCategoryBadgeLabel(item.category)}
                              </span>
                            </div>
                            <div className="absolute bottom-3 right-3 bg-emerald-950/85 backdrop-blur-md px-3 py-1 rounded-xl text-amber-300 text-xs font-extrabold font-['Outfit'] border border-emerald-700">
                              {item.capacity}
                            </div>
                          </div>

                          <div
                            className={`flex flex-col justify-between ${
                              isFeaturedSingle ? 'md:col-span-7' : 'flex-1'
                            }`}
                          >
                            <div className="p-6">
                              <h4 className="text-lg font-bold text-slate-900 font-['Outfit'] mb-2 group-hover:text-emerald-800 transition-colors">
                                {title}
                              </h4>

                              {location && location.trim().length > 0 && (
                                <p className="text-xs text-slate-500 flex items-center gap-1.5 mb-3.5">
                                  <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                  <span>{location}</span>
                                </p>
                              )}

                              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                                {highlight || 'Commissioned with high-performance Tier-1 modules.'}
                              </p>
                            </div>

                            <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between">
                              <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1">
                                <Zap className="w-3.5 h-3.5" />
                                <span>{isMr ? 'MNRE मानकानुसार प्रमाणित' : 'MNRE Certified EPC'}</span>
                              </span>
                              <a
                                href="#contact"
                                className="min-h-[40px] px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-emerald-50 text-xs font-bold text-slate-800 hover:text-emerald-800 inline-flex items-center gap-1.5 transition-colors"
                              >
                                <span>{isMr ? 'माहिती विचारा' : 'Enquire'}</span>
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
