import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Users, ArrowUpRight, ShieldCheck, Filter, RotateCcw } from 'lucide-react';
import { Member } from '../data/members';
import { memberService } from '../services/memberService';
import { SITE_CONFIG } from '../config/siteConfig';

export const MembersDirectory: React.FC = () => {
  const [members, setMembers] = useState<Member[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('ALL');
  const [loading, setLoading] = useState(true);

  const departments = ['ALL', 'Leadership', 'Performance', 'Writing', 'Direction', 'Production'];

  useEffect(() => {
    document.title = `Member Directory — ${SITE_CONFIG.brandName} Digital V-Card System`;
  }, []);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    memberService
      .searchMembers(searchQuery, selectedDept)
      .then((res) => {
        if (isMounted) setMembers(res);
      })
      .catch((err) => {
        console.error('Error fetching members:', err);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [searchQuery, selectedDept]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedDept('ALL');
  };

  return (
    <div className="min-h-screen bg-[#090909] text-white pt-28 pb-20 selection:bg-[#FFD700] selection:text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header Lockup */}
        <div className="border-b border-white/10 pb-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#FFD700]/50 bg-black/60 text-[#FFD700] text-xs font-montserrat tracking-[0.25em] uppercase font-semibold">
            <Users className="w-3.5 h-3.5" />
            <span>MT PRODUCTION // VERIFIED ROSTER</span>
          </div>

          <h1 className="text-5xl sm:text-7xl font-bebas tracking-wide text-white leading-none">
            MEMBER <span className="text-[#FFD700]">DIRECTORY</span>
          </h1>

          <p className="text-sm sm:text-base text-zinc-300 font-poppins max-w-2xl leading-relaxed">
            Browse verified digital identity credentials across executive leadership, directing attachments, screenwriting, performance, and post-production management.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, role, or member ID (e.g. Sonu, MTP24001)..."
                className="w-full pl-10 pr-4 py-3 bg-[#141414] border border-white/15 focus:border-[#FFD700] text-xs sm:text-sm text-white placeholder-zinc-500 outline-none transition-colors font-poppins"
              />
            </div>

            {/* Department Filter Chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
              {departments.map((dept) => (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setSelectedDept(dept)}
                  className={`px-3 py-2 text-[10px] sm:text-xs font-montserrat tracking-wider uppercase font-semibold whitespace-nowrap transition-colors cursor-pointer border ${
                    selectedDept === dept
                      ? 'bg-[#FFD700] text-black border-[#FFD700]'
                      : 'bg-[#141414] text-zinc-400 border-white/10 hover:border-white/30 hover:text-white'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Member Grid */}
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center gap-3">
            <div className="w-10 h-10 border-2 border-[#FFD700] border-t-transparent rounded-full animate-spin" />
            <span className="font-mono text-xs tracking-widest text-[#FFD700] uppercase">
              QUERYING MEMBER DATABASE...
            </span>
          </div>
        ) : members.length === 0 ? (
          /* Empty State */
          <div className="p-12 sm:p-16 bg-[#141414] border border-white/10 text-center space-y-4 max-w-lg mx-auto">
            <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto text-zinc-400">
              <Search className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="font-bebas text-2xl tracking-wide text-white">NO MEMBERS FOUND</h3>
              <p className="text-xs text-zinc-400 font-poppins">
                No member records matched your query "{searchQuery}" with department "{selectedDept}".
              </p>
            </div>
            <button
              onClick={handleClearFilters}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#FFD700] hover:bg-yellow-400 text-black font-montserrat font-bold text-xs tracking-wider uppercase transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>RESET FILTERS</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {members.map((m) => (
              <div
                key={m.id}
                className="bg-[#141414] border border-white/10 hover:border-[#FFD700]/70 p-6 flex flex-col justify-between space-y-6 transition-all duration-300 hover-lift group"
              >
                {/* Top Badge & Member ID */}
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#FFD700]" />
                    <span className="font-mono text-[10px] tracking-widest text-[#FFD700] uppercase font-bold">
                      {m.memberId}
                    </span>
                  </div>
                  {m.department && (
                    <span className="text-[9px] font-mono tracking-widest text-zinc-400 uppercase bg-white/5 px-2 py-0.5 border border-white/10">
                      {m.department}
                    </span>
                  )}
                </div>

                {/* Portrait & Details */}
                <div className="flex items-start gap-4">
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden border border-white/15 bg-zinc-950 shrink-0">
                    {m.portrait ? (
                      <img
                        src={m.portrait}
                        alt={`${m.name} portrait`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover filter grayscale contrast-125 group-hover:grayscale-0 transition-all duration-500"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-zinc-900 text-[#FFD700] font-bebas text-2xl">
                        {m.name.charAt(0)}
                      </div>
                    )}
                  </div>

                  <div className="space-y-1 min-w-0">
                    <h3 className="font-bebas text-3xl tracking-wide text-white group-hover:text-[#FFD700] transition-colors truncate">
                      {m.name}
                    </h3>
                    <p className="font-montserrat text-xs tracking-wider uppercase text-zinc-300 font-semibold truncate">
                      {m.designation}
                    </p>
                    <p className="text-[10px] font-mono text-zinc-400 truncate">
                      {m.company}
                    </p>
                  </div>
                </div>

                {/* Bio Excerpt */}
                {m.bio && (
                  <p className="text-xs text-zinc-400 font-poppins line-clamp-2 leading-relaxed">
                    {m.bio}
                  </p>
                )}

                {/* Footer Action */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-zinc-500">
                    DIGITAL IDENTITY CARD
                  </span>
                  <Link
                    to={`/card/${m.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-montserrat font-bold tracking-widest text-[#FFD700] hover:text-yellow-300 uppercase transition-colors"
                  >
                    <span>VIEW CARD</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
