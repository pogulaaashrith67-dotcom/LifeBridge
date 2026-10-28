import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Scale,
  ShieldAlert,
  Briefcase,
  Home,
  Users,
  FileText,
  Search,
  ExternalLink,
  AlertCircle,
  PhoneCall,
  CheckCircle2,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { api } from '../../api/client';

export const LegalHome: React.FC = () => {
  const [guidanceData, setGuidanceData] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState('consumer');
  const [authorityCategory, setAuthorityCategory] = useState('consumer');

  useEffect(() => {
    const fetchGuidance = async () => {
      try {
        const res = await api.get('/legal/guidance');
        if (res.data?.success) {
          setGuidanceData(res.data.categories);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchGuidance();
  }, []);

  const activeCategory = guidanceData.find(c => c.id === activeTab) || guidanceData[0];

  const authorityMap: Record<string, { authority: string; reason: string; docs: string[]; link: string }> = {
    consumer: {
      authority: 'District Consumer Disputes Redressal Commission / NCH',
      reason: 'For defective products, unfair trade practices, and deficiencies in paid services under Consumer Protection Act 2019.',
      docs: ['Invoice/Receipt', 'Warranty documentation', 'Written communications with seller'],
      link: 'https://consumerhelpline.gov.in/'
    },
    cybercrime: {
      authority: 'National Cyber Crime Reporting Portal & Cyber Police Station',
      reason: 'For online financial fraud, UPI skimming, unauthorized card transactions, and phishing attacks.',
      docs: ['Bank statement showing transaction UTR', 'SMS/WhatsApp screenshots', 'Fraudulent URL/phone number'],
      link: 'https://cybercrime.gov.in/'
    },
    workplace: {
      authority: 'Office of the Labour Commissioner / Labour Court',
      reason: 'For non-payment of wages, arbitrary termination without statutory notice, or industrial disputes.',
      docs: ['Employment contract / Offer letter', 'Salary slips & bank statements', 'Resignation/termination letters'],
      link: 'https://samadhan.labour.gov.in/'
    },
    rental: {
      authority: 'Rent Authority / Rent Court (under Model Tenancy Act)',
      reason: 'For arbitrary withholding of security deposit, unlawful eviction notice, or refusal of essential repairs.',
      docs: ['Registered Lease/Rent Agreement', 'Security deposit bank transfer receipt', 'Move-in/Move-out property photos'],
      link: 'https://mohua.gov.in/'
    },
    'legal-aid': {
      authority: 'District Legal Services Authority (DLSA) / NALSA',
      reason: 'For free legal defense and counsel representation to eligible citizens under Legal Services Authorities Act.',
      docs: ['Income certificate / BPL card', 'Aadhaar / Voter ID', 'Grievance / Court notice summons'],
      link: 'https://nalsa.gov.in/'
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Banner */}
      <div className="bg-gradient-to-r from-navy-950 via-navy-900 to-navy-800 text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-navy-800 relative overflow-hidden">
        <div className="max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <Scale className="w-4 h-4" />
            Legal Help & Consumer Guidance
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Know Your Rights. Take Action.
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Understand legal procedural remedies for consumer grievances, cyber scams, wage disputes, and tenancy conflicts. Generate structured notices ready for service.
          </p>

          <div className="pt-2">
            <Link
              to="/legal-help/letter-generator"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm transition-colors shadow-md"
            >
              <FileText className="w-4 h-4" /> Launch Formal Complaint Letter Generator
            </Link>
          </div>
        </div>
      </div>

      {/* Legal Safeguard Notice */}
      <div className="p-5 rounded-2xl bg-amber-50/80 border border-amber-200 text-amber-900 text-xs sm:text-sm flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <strong className="font-semibold">LifeBridge Legal Information Safeguard:</strong>
          <p className="text-amber-800 text-xs leading-relaxed">
            The guidance and drafts generated on this platform are for informational and procedural assistance only. LifeBridge is not a law firm and does not provide formal legal representation or guarantee court outcomes. For complex disputes, consult an advocate registered with the Bar Council or visit your nearest Legal Services Authority.
          </p>
        </div>
      </div>

      {/* Subcategory Interactive Guidance Tabs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left category list */}
        <div className="lg:col-span-4 space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Legal Issue Categories</div>
          <button
            onClick={() => setActiveTab('consumer')}
            className={`w-full p-4 rounded-2xl text-left border transition-all flex items-center justify-between ${
              activeTab === 'consumer' ? 'bg-navy-900 text-white border-navy-900 shadow-sm' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <div className="flex items-center gap-3">
              <Scale className={`w-5 h-5 ${activeTab === 'consumer' ? 'text-teal-400' : 'text-slate-500'}`} />
              <div>
                <div className="font-bold text-sm">Consumer Complaints</div>
                <div className="text-xs opacity-80">Defective goods & deficiency</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 opacity-60" />
          </button>

          <button
            onClick={() => setActiveTab('cybercrime')}
            className={`w-full p-4 rounded-2xl text-left border transition-all flex items-center justify-between ${
              activeTab === 'cybercrime' ? 'bg-navy-900 text-white border-navy-900 shadow-sm' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <div className="flex items-center gap-3">
              <ShieldAlert className={`w-5 h-5 ${activeTab === 'cybercrime' ? 'text-teal-400' : 'text-slate-500'}`} />
              <div>
                <div className="font-bold text-sm">Cybercrime & Online Fraud</div>
                <div className="text-xs opacity-80">UPI scams, phishing & 1930</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 opacity-60" />
          </button>

          <button
            onClick={() => setActiveTab('workplace')}
            className={`w-full p-4 rounded-2xl text-left border transition-all flex items-center justify-between ${
              activeTab === 'workplace' ? 'bg-navy-900 text-white border-navy-900 shadow-sm' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <div className="flex items-center gap-3">
              <Briefcase className={`w-5 h-5 ${activeTab === 'workplace' ? 'text-teal-400' : 'text-slate-500'}`} />
              <div>
                <div className="font-bold text-sm">Salary & Workplace Disputes</div>
                <div className="text-xs opacity-80">Unpaid wages & labor rights</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 opacity-60" />
          </button>

          <button
            onClick={() => setActiveTab('rental')}
            className={`w-full p-4 rounded-2xl text-left border transition-all flex items-center justify-between ${
              activeTab === 'rental' ? 'bg-navy-900 text-white border-navy-900 shadow-sm' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <div className="flex items-center gap-3">
              <Home className={`w-5 h-5 ${activeTab === 'rental' ? 'text-teal-400' : 'text-slate-500'}`} />
              <div>
                <div className="font-bold text-sm">Rental & Housing Issues</div>
                <div className="text-xs opacity-80">Security deposit & tenancy</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 opacity-60" />
          </button>

          <button
            onClick={() => setActiveTab('legal-aid')}
            className={`w-full p-4 rounded-2xl text-left border transition-all flex items-center justify-between ${
              activeTab === 'legal-aid' ? 'bg-navy-900 text-white border-navy-900 shadow-sm' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <div className="flex items-center gap-3">
              <Users className={`w-5 h-5 ${activeTab === 'legal-aid' ? 'text-teal-400' : 'text-slate-500'}`} />
              <div>
                <div className="font-bold text-sm">Legal Aid Finder (NALSA)</div>
                <div className="text-xs opacity-80">Free legal defense counsel</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 opacity-60" />
          </button>
        </div>

        {/* Right Detail Pane */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          {activeCategory && (
            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-md">
                  Procedural Guide
                </span>
                <h2 className="text-2xl font-bold text-navy-900 mt-2">{activeCategory.name}</h2>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">{activeCategory.description}</p>
              </div>

              {activeCategory.urgentWarning && (
                <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-xs sm:text-sm font-semibold flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-red-600 shrink-0" />
                  {activeCategory.urgentWarning}
                </div>
              )}

              {/* Official Helpline Bar */}
              {(activeCategory.officialHelpline || activeCategory.officialPortal) && (
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-4">
                  {activeCategory.officialHelpline && (
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-800">
                      <PhoneCall className="w-4 h-4 text-teal-600" />
                      <span>{activeCategory.officialHelpline}</span>
                    </div>
                  )}
                  {activeCategory.officialPortal && (
                    <a
                      href={activeCategory.officialPortal}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-xl bg-navy-900 text-white text-xs font-semibold hover:bg-navy-800 transition-colors flex items-center gap-1.5"
                    >
                      Official Portal <ExternalLink className="w-3.5 h-3.5 text-teal-400" />
                    </a>
                  )}
                </div>
              )}

              {/* Steps */}
              {activeCategory.steps && (
                <div className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">Recommended Next Steps</h3>
                  <div className="space-y-2">
                    {activeCategory.steps.map((st: string, idx: number) => (
                      <div key={idx} className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200 text-xs sm:text-sm text-slate-800 flex items-start gap-3">
                        <span className="w-5 h-5 rounded-full bg-teal-600 text-white font-bold flex items-center justify-center text-[10px] shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span>{st}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Relevant Documents */}
              {activeCategory.relevantDocuments && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Essential Evidence & Documents</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {activeCategory.relevantDocuments.map((doc: string, idx: number) => (
                      <div key={idx} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                        <span>{doc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-400">Need to send formal correspondence?</span>
                <Link
                  to="/legal-help/letter-generator"
                  className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" /> Draft Legal Notice Now
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Appropriate Authority Finder Tool */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy-50 text-navy-800 text-xs font-semibold uppercase tracking-wider mb-2">
            <ShieldCheck className="w-4 h-4 text-teal-600" />
            Statutory Jurisdiction Finder
          </div>
          <h2 className="text-2xl font-bold text-navy-900">Find the Appropriate Authority</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Ensure you lodge your grievance before the authorized regulatory tribunal or statutory commission.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {Object.keys(authorityMap).map((key) => (
            <button
              key={key}
              onClick={() => setAuthorityCategory(key)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                authorityCategory === key
                  ? 'bg-navy-900 text-white border-navy-900 shadow-xs'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {key === 'consumer' && 'Consumer Grievance'}
              {key === 'cybercrime' && 'Online Cyber Fraud'}
              {key === 'workplace' && 'Employment & Wages'}
              {key === 'rental' && 'Housing & Tenancy'}
              {key === 'legal-aid' && 'Legal Aid Counsel'}
            </button>
          ))}
        </div>

        {authorityMap[authorityCategory] && (
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700 bg-teal-100/70 px-2 py-0.5 rounded">
                  Designated Body
                </span>
                <h3 className="text-lg font-bold text-navy-900 mt-1">
                  {authorityMap[authorityCategory].authority}
                </h3>
              </div>
              <a
                href={authorityMap[authorityCategory].link}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-navy-900 text-white text-xs font-semibold hover:bg-navy-800 transition-colors flex items-center gap-1.5 shrink-0"
              >
                Visit Verified Portal <ExternalLink className="w-3.5 h-3.5 text-teal-400" />
              </a>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              <strong>Jurisdiction Basis:</strong> {authorityMap[authorityCategory].reason}
            </p>

            <div className="text-xs text-slate-600">
              <strong className="text-slate-800">Essential Documents to Attach:</strong>
              <div className="flex flex-wrap gap-2 mt-1.5">
                {authorityMap[authorityCategory].docs.map((doc, idx) => (
                  <span key={idx} className="bg-white px-2.5 py-1 rounded-md border border-slate-200 text-slate-700">
                    ✓ {doc}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
