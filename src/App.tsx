import React, { useState, useEffect, ReactNode } from "react";
import { BrowserRouter, Routes, Route, Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { jsPDF } from "jspdf";
import { 
  Home, 
  History as HistoryIcon, 
  User, 
  Search, 
  ShieldCheck, 
  CreditCard, 
  CheckCircle2, 
  XCircle,
  Menu,
  ChevronLeft,
  BadgeCheck,
  Sun,
  Moon,
  Smartphone,
  Wallet,
  Landmark
} from "lucide-react";

// Types
interface Institution {
  id: string;
  name: string;
  location: string;
  type: string;
  logo: string;
}

// Components
const ThemeToggle = ({ isDark, toggle }: { isDark: boolean; toggle: () => void }) => (
  <button 
    onClick={toggle}
    className="p-2 rounded-xl bg-surface-variant/50 text-on-surface-variant hover:text-primary transition-colors border border-outline-variant"
    aria-label="Toggle Theme"
  >
    {isDark ? <Sun size={18} /> : <Moon size={18} />}
  </button>
);

const TopAppBar = ({ isDark, toggle }: { isDark: boolean; toggle: () => void }) => {
  const location = useLocation();
  const showBack = location.pathname !== "/";
  
  return (
    <header className="fixed top-0 left-0 w-full z-50 h-16 bg-surface border-b border-outline-variant flex items-center justify-between px-6 transition-colors duration-200">
      <div className="flex items-center gap-4">
        {showBack && (
          <Link to={-1 as any} className="p-2 -ml-2 text-on-surface hover:text-primary transition-colors">
            <ChevronLeft size={20} />
          </Link>
        )}
        <div className="flex items-center gap-2 font-bold tracking-tight text-xl">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <div className="w-3 h-3 bg-white rounded-sm"></div>
          </div>
          <span className="dark:text-on-surface">EduPay.</span>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <ThemeToggle isDark={isDark} toggle={toggle} />
        <div className="w-9 h-9 bg-surface-variant rounded-full flex items-center justify-center border border-outline-variant">
          <User size={18} className="text-on-surface-variant" />
        </div>
      </div>
    </header>
  );
};

const BottomNav = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed bottom-0 left-0 w-full h-20 bg-surface border-t border-outline-variant flex justify-around items-center px-4 pb-4 transition-colors duration-200">
      <Link to="/" className={`flex flex-col items-center gap-1 px-6 py-2 rounded-xl transition-all ${isActive("/") ? "bg-surface-variant text-primary" : "text-on-surface-variant hover:text-on-surface"}`}>
        <Home size={22} />
        <span className="text-[10px] font-bold uppercase tracking-wider">Home</span>
      </Link>
      <Link to="/history" className={`flex flex-col items-center gap-1 px-6 py-2 rounded-xl transition-all ${isActive("/history") ? "bg-surface-variant text-primary" : "text-on-surface-variant hover:text-on-surface"}`}>
        <HistoryIcon size={22} />
        <span className="text-[10px] font-bold uppercase tracking-wider">History</span>
      </Link>
      <Link to="/profile" className={`flex flex-col items-center gap-1 px-6 py-2 rounded-xl transition-all ${isActive("/profile") ? "bg-surface-variant text-primary" : "text-on-surface-variant hover:text-on-surface"}`}>
        <User size={22} />
        <span className="text-[10px] font-bold uppercase tracking-wider">Profile</span>
      </Link>
    </nav>
  );
};

// Pages
const Welcome = () => (
  <div className="flex flex-col gap-10">
    <div>
      <h1 className="text-4xl font-semibold tracking-tight text-on-surface">Good Morning.</h1>
      <p className="text-on-surface-variant text-sm mt-2">Manage your educational dues with institutional precision.</p>
    </div>
    
    <div className="grid grid-cols-1 gap-6">
      <Link to="/search?type=university" className="p-8 bg-surface border border-outline-variant rounded-2xl shadow-sm hover:shadow-md hover:border-outline transition-all flex flex-col gap-6 group">
        <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white shrink-0">
          <ShieldCheck size={24} />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-on-surface">Higher Ed Portal</h3>
          <p className="text-sm text-on-surface-variant mt-1 italic">Process university and college fees.</p>
        </div>
      </Link>

      <Link to="/search?type=school" className="p-8 bg-surface border border-outline-variant rounded-2xl shadow-sm hover:shadow-md hover:border-outline transition-all flex flex-col gap-6 group">
        <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center text-white shrink-0">
          <Landmark size={24} />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-on-surface">K-12 Schools</h3>
          <p className="text-sm text-on-surface-variant mt-1 italic">Payments for primary and secondary schools.</p>
        </div>
      </Link>
      
      <div className="p-8 bg-surface border border-outline-variant rounded-2xl shadow-sm hover:shadow-md hover:border-outline transition-all flex flex-col gap-6 group cursor-pointer">
        <div className="w-12 h-12 bg-surface-variant rounded-xl flex items-center justify-center text-on-surface-variant shrink-0 group-hover:bg-primary/5 group-hover:text-primary transition-colors">
          <User size={24} />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-on-surface">Parent Access</h3>
          <p className="text-sm text-on-surface-variant mt-1">Manage multiple enrollments from a single dashboard.</p>
        </div>
      </div>
    </div>
    
    <div className="mt-auto pt-8 border-t border-outline-variant flex items-center justify-between">
      <p className="text-[10px] font-bold text-outline uppercase tracking-widest">Compliance Partners</p>
      <div className="flex gap-4">
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-on-surface-variant uppercase">
          <BadgeCheck size={12} className="text-secondary" /> SBP Regulated
        </div>
      </div>
    </div>
  </div>
);

const SearchPage = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialTab = queryParams.get('type') === 'school' ? 'school' : 'university';

  const universities: Institution[] = [
    { 
      id: "1", 
      name: "Punjab University", 
      location: "Lahore", 
      type: "Public Sector", 
      logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuBWcYstdKWHvO1Gy9ty_30TG1zZm51bGf6BvyMlwpbZLfxteC0csZ6akHtKI0VRdIchKdzWIiKGMBxAh3kPA3wn97Wb-KQ4FV-3hCnMpD_y1YW3L9DFfRRpef3TqnmDzMZhLxuoXQq916gJIr-P67FI_D5Y0mkxgoA2dFPEziDGrYih17RUF-m4s58eogfLlbNmGuqwlZPSGGxlZ6XdeR_vI6aGs_Bir9GOez-z3b7YsWnFMsDI5tRpTb7ymcTnPeZ8rj5T5g6uK8QL" 
    },
    { 
      id: "2", 
      name: "LUMS University", 
      location: "Lahore", 
      type: "Private Sector", 
      logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuD7YAL4QdWnSviy0SEV0Y2OlowSN8acgr4apuHfiyqi8Rso7XdUUcYfRmh8WoTkyDlpdtI4qlDmmILkWQsevRKe7FiOznpkB130PN9HAorWYMUlzLWnsLHIr0-3FnYDCCVpwAQ7z978Yh15Tt6IjUHTN0-u7UZYRJPfKoMIuPB5YkQnPZwZKxzBnJtrqwZe8huCKU4njcp7HwrE8MDZo-2HF2Wtd-xgdJLf6XQCE6Mr9EhTNVS9ucKm9r4DYPtNVryAE82ZrEp19_wT" 
    },
    { 
      id: "3", 
      name: "NUST Islamabad", 
      location: "Islamabad", 
      type: "Public Sector", 
      logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuCa4tvLQ4yczSjBzI70tZvCLgAfJkVG4VURLZ5Gf-OYLRUgeiwOKT3jZHyZ-70RuJVLvFTRtYFow39qf_5YQeExfiuplIv8KrXCPyBF9Qbv-ZeKFzzCH-9zL7mjNycyl9O7E8bjt0ud0NSZzI5T3yUJrVPKJghPZvgkeDwe4hottiCNYhjIAzFGGLde5SezfB30sFFijuODmHKZ_Xw60cRDSKkQjXRhYT8EpS5nSdR-Jp1sbopL0t0hWlzF9vXAub1CWcFf8RG-iEJf" 
    },
    { 
      id: "4", 
      name: "Aga Khan Medical", 
      location: "Karachi", 
      type: "Medical", 
      logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuBbD4RV3uEoM99ipnkSNDjGDdRAFBtkDIQl1bi0i7wKDckvslVS52f7wmbps7nkXsoSfZydVC-nE8427qAMI1fQ9w7uOLB3DBSaeDYyp6jp8SSgXowQ9_Vyv-aln3I7attoSaHeKXKnNwr_yqr3SE5SdDreL5n-QyRPuzpUJe0WT482cWUcbEX3TOXL0dwCdJ2jyvrwcaBV4IR5Em_4h_C3Hrp95yvu_SoHPcXdugCcfSBhIZRiXUbM_XIoejoUST6P1bB-UjBPPKLB" 
    },
    { 
      id: "5", 
      name: "FAST-NUCES", 
      location: "Multi-Campus", 
      type: "IT & Engg", 
      logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuArSSvOimjycDlfW-Acar0qarl0C2elgHu6PEInK7jWtYMoU5UIVMNlXLQowIkhMbeQ0b2OPAJR4QyzmPwuqRe-eoFDUiO-74wXE63nkqqR8l5KUlwqYPd53AhTR7JRo00FmFa0kjlrY_nDCFG5DEAPzlKzbjrCFf8tNQjQtsRhbUX2awPAFyEBi17WSpc816k7VE_J5bq2UVEM9xcidkLLLlutDD8wzdaXVi_1bRJIGGJBgi1y3_cMCmu0upnxMcJ1Ph_lIJchvI3L" 
    },
  ];

  const schools: Institution[] = [
    { id: "6", name: "Beaconhouse School", location: "Nationwide", type: "Private", logo: "🏫" },
    { id: "7", name: "Lahore Grammar School", location: "Lahore", type: "Private", logo: "📚" },
    { id: "8", name: "The City School", location: "Nationwide", type: "Private", logo: "🏤" },
    { id: "9", name: "Roots International", location: "Islamabad", type: "Private", logo: "🎓" },
  ];

  const [activeTab, setActiveTab] = useState<'university' | 'school'>(initialTab);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Institutions</h2>
          <div className="flex bg-surface-variant p-1 rounded-xl border border-outline-variant">
            <button 
              onClick={() => setActiveTab('university')}
              className={`px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all ${activeTab === 'university' ? 'bg-white shadow-sm text-primary' : 'text-on-surface-variant hover:text-on-surface'}`}
            >
              Higher Ed
            </button>
            <button 
              onClick={() => setActiveTab('school')}
              className={`px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all ${activeTab === 'school' ? 'bg-white shadow-sm text-primary' : 'text-on-surface-variant hover:text-on-surface'}`}
            >
              Schools
            </button>
          </div>
        </div>
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors" size={20} />
          <input 
            type="text" 
            placeholder="Search university, college or school..." 
            className="w-full h-14 pl-12 pr-4 bg-surface border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none shadow-sm dark:text-on-surface"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {(activeTab === 'university' ? universities : schools).map(inst => (
          <Link key={inst.id} to={`/verify/${inst.id}`} className="flex items-center gap-4 p-4 bg-surface border border-outline-variant rounded-xl hover:border-primary transition-all active:scale-[0.98]">
            <div className="w-14 h-14 rounded-lg bg-surface-variant flex items-center justify-center overflow-hidden border border-outline-variant p-1">
              {inst.logo.startsWith('http') ? (
                <img src={inst.logo} alt={inst.name} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
              ) : (
                <span className="text-2xl">{inst.logo}</span>
              )}
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-on-surface leading-tight">{inst.name}</h4>
              <p className="text-xs text-on-surface-variant">{inst.location}</p>
            </div>
            <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-[9px] font-bold uppercase tracking-wider">
              {inst.type}
            </span>
          </Link>
        ))}
        
        <div className="p-6 border-2 border-dashed border-outline-variant rounded-2xl flex flex-col items-center gap-2 text-on-surface-variant bg-surface-variant/10 cursor-pointer hover:bg-surface-variant/20 transition-colors mt-4 text-center">
          <Menu size={24} />
          <p className="text-sm font-semibold">Missing Institution?</p>
          <p className="text-xs">Request to add your school</p>
        </div>
      </div>
    </div>
  );
};

const VerifyStudent = () => {
  const [id, setId] = useState("");
  const { id: instId } = useParams();
  
  const isValid = id.length > 0 && /^[a-zA-Z0-9-]+$/.test(id);
  const hasError = id.length > 0 && !/^[a-zA-Z0-9-]+$/.test(id);
  
  // Real institution data (duplicated for simplicity in this component or could be moved to constants)
  const institutions: Record<string, Institution> = {
    "1": { 
      id: "1", 
      name: "Punjab University", 
      location: "Lahore", 
      type: "Public Sector", 
      logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuBWcYstdKWHvO1Gy9ty_30TG1zZm51bGf6BvyMlwpbZLfxteC0csZ6akHtKI0VRdIchKdzWIiKGMBxAh3kPA3wn97Wb-KQ4FV-3hCnMpD_y1YW3L9DFfRRpef3TqnmDzMZhLxuoXQq916gJIr-P67FI_D5Y0mkxgoA2dFPEziDGrYih17RUF-m4s58eogfLlbNmGuqwlZPSGGxlZ6XdeR_vI6aGs_Bir9GOez-z3b7YsWnFMsDI5tRpTb7ymcTnPeZ8rj5T5g6uK8QL" 
    },
    "2": { 
      id: "2", 
      name: "LUMS University", 
      location: "Lahore", 
      type: "Private Sector", 
      logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuD7YAL4QdWnSviy0SEV0Y2OlowSN8acgr4apuHfiyqi8Rso7XdUUcYfRmh8WoTkyDlpdtI4qlDmmILkWQsevRKe7FiOznpkB130PN9HAorWYMUlzLWnsLHIr0-3FnYDCCVpwAQ7z978Yh15Tt6IjUHTN0-u7UZYRJPfKoMIuPB5YkQnPZwZKxzBnJtrqwZe8huCKU4njcp7HwrE8MDZo-2HF2Wtd-xgdJLf6XQCE6Mr9EhTNVS9ucKm9r4DYPtNVryAE82ZrEp19_wT" 
    },
    "3": { 
      id: "3", 
      name: "NUST Islamabad", 
      location: "Islamabad", 
      type: "Public Sector", 
      logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuCa4tvLQ4yczSjBzI70tZvCLgAfJkVG4VURLZ5Gf-OYLRUgeiwOKT3jZHyZ-70RuJVLvFTRtYFow39qf_5YQeExfiuplIv8KrXCPyBF9Qbv-ZeKFzzCH-9zL7mjNycyl9O7E8bjt0ud0NSZzI5T3yUJrVPKJghPZvgkeDwe4hottiCNYhjIAzFGGLde5SezfB30sFFijuODmHKZ_Xw60cRDSKkQjXRhYT8EpS5nSdR-Jp1sbopL0t0hWlzF9vXAub1CWcFf8RG-iEJf" 
    },
    "4": { 
      id: "4", 
      name: "Aga Khan Medical", 
      location: "Karachi", 
      type: "Medical", 
      logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuBbD4RV3uEoM99ipnkSNDjGDdRAFBtkDIQl1bi0i7wKDckvslVS52f7wmbps7nkXsoSfZydVC-nE8427qAMI1fQ9w7uOLB3DBSaeDYyp6jp8SSgXowQ9_Vyv-aln3I7attoSaHeKXKnNwr_yqr3SE5SdDreL5n-QyRPuzpUJe0WT482cWUcbEX3TOXL0dwCdJ2jyvrwcaBV4IR5Em_4h_C3Hrp95yvu_SoHPcXdugCcfSBhIZRiXUbM_XIoejoUST6P1bB-UjBPPKLB" 
    },
    "5": { 
      id: "5", 
      name: "FAST-NUCES", 
      location: "Multi-Campus", 
      type: "IT & Engg", 
      logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuArSSvOimjycDlfW-Acar0qarl0C2elgHu6PEInK7jWtYMoU5UIVMNlXLQowIkhMbeQ0b2OPAJR4QyzmPwuqRe-eoFDUiO-74wXE63nkqqR8l5KUlwqYPd53AhTR7JRo00FmFa0kjlrY_nDCFG5DEAPzlKzbjrCFf8tNQjQtsRhbUX2awPAFyEBi17WSpc816k7VE_J5bq2UVEM9xcidkLLLlutDD8wzdaXVi_1bRJIGGJBgi1y3_cMCmu0upnxMcJ1Ph_lIJchvI3L" 
    },
    "6": { id: "6", name: "Beaconhouse School", location: "Nationwide", type: "Private", logo: "🏫" },
    "7": { id: "7", name: "Lahore Grammar School", location: "Lahore", type: "Private", logo: "📚" },
    "8": { id: "8", name: "The City School", location: "Nationwide", type: "Private", logo: "🏤" },
    "9": { id: "9", name: "Roots International", location: "Islamabad", type: "Private", logo: "🎓" },
  };

  const institution = instId ? institutions[instId] : null;

  return (
    <div className="space-y-4">
      <div className="p-8 bg-surface border border-outline-variant rounded-2xl shadow-sm text-center space-y-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full -mr-8 -mt-8"></div>
        <div className="space-y-3 relative z-10">
          <div className="w-16 h-16 bg-surface-variant rounded-2xl flex items-center justify-center mx-auto mb-4 border border-outline-variant overflow-hidden p-2">
            {institution?.logo.startsWith('http') ? (
              <img src={institution.logo} alt={institution.name} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
            ) : (
              <User size={32} className="text-primary" />
            )}
          </div>
          <h2 className="text-2xl font-semibold tracking-tight">{institution ? institution.name : "Verification"}</h2>
          <p className="text-sm text-on-surface-variant max-w-[240px] mx-auto leading-relaxed">
            {institution ? `Enrollment verification for ${institution.name}` : "Please enter your university credentials to access your billing dashboard."}
          </p>
        </div>

        <div className="space-y-6 relative z-10">
          <div className="space-y-2 text-left">
            <label className="text-[10px] font-bold uppercase text-on-surface-variant tracking-widest ml-1">Student Identifier</label>
            <input 
              type="text" 
              value={id}
              onChange={(e) => setId(e.target.value)}
              placeholder="e.g. FA21-BCS-001" 
              className={`w-full h-12 px-4 bg-surface-variant/50 border rounded-xl focus:ring-1 outline-none transition-all text-sm font-medium ${hasError ? 'border-error focus:ring-error text-error' : 'border-outline-variant focus:ring-primary focus:border-primary dark:text-on-surface'}`}
            />
            {hasError && (
              <p className="text-[10px] text-error font-medium ml-1 animate-in fade-in slide-in-from-top-1">
                Only alphanumeric characters and hyphens allowed
              </p>
            )}
          </div>
          
          <Link 
            to={isValid ? "/fee" : "#"} 
            onClick={(e) => !isValid && e.preventDefault()}
            className={`w-full h-12 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${isValid ? "bg-primary text-white shadow-sm hover:shadow-md active:scale-[0.99]" : "bg-outline-variant text-white cursor-not-allowed"}`}
          >
            Access Dashboard <ChevronLeft size={16} className="rotate-180" />
          </Link>
        </div>
      </div>
      
      <p className="text-center text-xs text-on-surface-variant px-8 leading-relaxed">
        By continuing, you agree to EduPay's secure transaction protocols as per SBP guidelines.
      </p>
    </div>
  );
};

const FeeDashboard = () => (
  <div className="space-y-6">
    <div className="p-8 bg-surface border border-outline-variant rounded-2xl shadow-sm flex flex-col gap-10 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -mr-8 -mt-8"></div>
      
      <div className="flex justify-between items-start relative z-10">
        <div className="space-y-1">
          <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Active Enrollment</p>
          <h3 className="text-2xl font-semibold text-on-surface tracking-tight">Ahmed Hassan</h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-xs text-on-surface-variant font-medium">CS / Sem 5</span>
            <span className="w-1 h-1 rounded-full bg-outline"></span>
            <span className="text-xs text-primary font-bold">NUST Islamabad</span>
          </div>
        </div>
        <div className="bg-surface-variant px-3 py-1.5 rounded-lg border border-outline-variant">
          <span className="text-[11px] font-bold text-on-surface">PU-99231</span>
        </div>
      </div>

      <div className="space-y-2 pt-6 border-t border-outline-variant/30 relative z-10">
        <p className="text-xs font-medium text-on-surface-variant">Total Outstanding Balance</p>
        <div className="flex items-end justify-between gap-4">
          <div className="flex flex-col">
            <h2 className="text-4xl font-bold tracking-tight text-on-surface">PKR 75,400</h2>
            <div className="flex items-center gap-2 mt-1">
              <p className="text-[10px] font-bold text-error uppercase tracking-widest">Due Date:</p>
              <p className="text-xs font-bold text-on-surface">Oct 15, 2023</p>
            </div>
          </div>
          <Link 
            to="/pay" 
            className="px-6 h-12 bg-primary text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            Pay Now <CreditCard size={18} />
          </Link>
        </div>
      </div>
    </div>

    <div className="bg-surface border border-outline-variant rounded-2xl shadow-sm overflow-hidden">
      <div className="px-6 py-4 border-b border-outline-variant bg-surface-variant/30 text-xs font-bold uppercase text-on-surface-variant tracking-wider">
        Line Item Breakdown
      </div>
      <div className="divide-y divide-outline-variant/50">
        {[
          { name: "Tuition Fee", amount: "62,000", cat: "Core Academic" },
          { name: "Lab & Resources", amount: "8,500", cat: "Technical Facilities" },
          { name: "Library & Sports", amount: "4,900", cat: "Misc Activities" },
        ].map((fee, i) => (
          <div key={i} className="flex items-center justify-between px-6 py-4 hover:bg-surface-variant/20 transition-colors">
            <div>
              <p className="font-semibold text-on-surface text-sm">{fee.name}</p>
              <p className="text-[10px] text-on-surface-variant font-medium">{fee.cat}</p>
            </div>
            <span className="font-bold text-on-surface text-sm">PKR {fee.amount}</span>
          </div>
        ))}
      </div>
    </div>

    <div className="p-4 bg-emerald-50 dark:bg-emerald-500/10 rounded-xl border border-emerald-100 dark:border-emerald-500/20 flex gap-4 items-center">
      <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0">
        <ShieldCheck size={16} className="text-emerald-600" />
      </div>
      <p className="text-[11px] text-emerald-700/80 dark:text-emerald-400 font-medium leading-relaxed">
        Institution verification complete. Your payment is ready to be processed through our secure SBP-regulated gateway.
      </p>
    </div>

    <Link to="/pay" className="w-full h-14 bg-primary text-white rounded-xl font-semibold flex items-center justify-center gap-3 shadow-sm hover:shadow-md hover:bg-primary/95 transition-all mt-4">
      Proceed to Payment <CreditCard size={20} />
    </Link>
  </div>
);

const PaymentMethod = () => {
  const [processing, setProcessing] = useState(false);
  const [confirmingMethod, setConfirmingMethod] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (processing) {
      const timer = setTimeout(() => {
        navigate("/success");
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [processing, navigate]);
  
  if (processing) return (
    <div className="flex flex-col items-center justify-center h-[60vh] gap-8 text-center">
      <div className="w-24 h-24 border-8 border-primary/20 border-t-primary rounded-full animate-spin"></div>
      <div className="space-y-2">
        <h2 className="text-2xl font-bold">Processing...</h2>
        <p className="text-on-surface-variant max-w-[240px] mx-auto text-sm leading-relaxed">
          Redirecting to secure banking portal. Please do not refresh.
        </p>
      </div>
      <div className="flex items-center gap-2 p-3 bg-surface-variant/30 rounded-xl text-[10px] font-bold uppercase text-outline">
        <ShieldCheck size={14} /> PCI-DSS Compliant
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold">Payment Methods</h2>
        <p className="text-sm text-on-surface-variant">Choose your preferred way to pay</p>
      </div>

      <div className="space-y-3">
        {[
          { name: "Easypaisa", info: "Mobile Wallet", active: true, icon: <Smartphone size={24} /> },
          { name: "JazzCash", info: "Mobile Wallet", active: false, icon: <Wallet size={24} /> },
          { name: "Bank Transfer", info: "ATM / Mobile App", active: false, icon: <Landmark size={24} /> },
          { name: "Debit/Credit Card", info: "Visa / Mastercard", active: false, icon: <CreditCard size={24} /> },
        ].map((method, i) => {
          const isSelected = confirmingMethod === method.name;
          const isActive = method.active;
          
          return (
            <button 
              key={i} 
              disabled={!isActive}
              onClick={() => isActive && setConfirmingMethod(method.name)}
              className={`w-full flex items-center justify-between p-5 rounded-2xl transition-all border outline-none
                ${!isActive ? 'opacity-40 grayscale cursor-not-allowed border-outline-variant bg-surface-variant/20' : 
                  isSelected ? 'border-primary bg-primary/5 shadow-sm scale-[1.01]' : 'bg-surface border-outline-variant hover:border-primary active:scale-[0.98]'}
                group`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl font-black transition-colors
                  ${isSelected ? 'bg-primary text-white' : 'bg-surface-variant text-outline group-hover:text-primary'}`}>
                  {method.icon}
                </div>
                <div className="text-left">
                  <p className={`font-bold transition-colors ${isSelected ? 'text-primary' : 'text-on-surface'}`}>{method.name}</p>
                  <p className="text-xs text-on-surface-variant">{method.info}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {!isActive && <span className="text-[10px] font-bold uppercase text-on-surface-variant bg-surface-variant px-2 py-1 rounded">Soon</span>}
                {isSelected ? (
                  <BadgeCheck size={20} className="text-primary animate-in zoom-in" />
                ) : (
                  <CreditCard size={18} className={`transition-colors ${isActive ? 'text-outline group-hover:text-primary' : 'text-outline/30'}`} />
                )}
              </div>
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {confirmingMethod && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setConfirmingMethod(null)}
              className="absolute inset-0 bg-primary/20 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-sm bg-white rounded-3xl shadow-2xl p-8 border border-outline-variant/30 space-y-6"
            >
              <div className="text-center space-y-2">
                <div className="w-16 h-16 bg-primary-container/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <CreditCard size={32} className="text-primary" />
                </div>
                <h3 className="text-xl font-bold tracking-tight">Confirm Payment</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  You are about to pay your institution fee using <span className="font-bold text-on-surface">{confirmingMethod}</span>.
                </p>
              </div>

              <div className="bg-surface-variant/50 rounded-2xl p-4 space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold uppercase text-outline tracking-widest">Amount</span>
                  <span className="font-black text-on-surface">PKR 75,400</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold uppercase text-outline tracking-widest">Institution</span>
                  <span className="font-black text-on-surface">NUST Islamabad</span>
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-2">
                <button 
                  onClick={() => {
                    setConfirmingMethod(null);
                    setProcessing(true);
                  }}
                  className="w-full h-12 bg-primary text-white rounded-xl font-semibold shadow-sm hover:brightness-110 active:scale-[0.98] transition-all"
                >
                  Confirm Payment
                </button>
                <button 
                  onClick={() => setConfirmingMethod(null)}
                  className="w-full h-12 bg-white border border-outline-variant text-on-surface-variant rounded-xl font-semibold hover:bg-surface-variant transition-all active:scale-[0.98]"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      
      {processing && (
        <label className="text-center block text-xs font-bold text-primary animate-pulse">
          Secure Verification Active
        </label>
      )}
    </div>
  );
};

const SuccessPage = () => {
  const navigate = useNavigate();
  
  const generateReceipt = () => {
    const doc = new jsPDF();
    const date = new Date().toLocaleString();
    const transactionId = "TXN-" + Math.random().toString(36).substring(2, 9).toUpperCase();

    // Brand Header
    doc.setFillColor(15, 23, 42); // slate-900
    doc.rect(0, 0, 210, 40, "F");
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont("helvetica", "bold");
    doc.text("EduPay Pakistan", 20, 25);
    
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text("Official Payment Receipt", 20, 32);

    // Content
    doc.setTextColor(15, 23, 42);
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text("Transaction Details", 20, 60);
    
    doc.setDrawColor(226, 232, 240);
    doc.line(20, 65, 190, 65);

    const details = [
      ["Institution", "NUST Islamabad"],
      ["Student Name", "Ahmed Hassan"],
      ["Roll Number", "PU-99231"],
      ["Amount Paid", "PKR 75,400"],
      ["Payment Date", date],
      ["Status", "SUCCESSFUL"],
      ["Transaction ID", transactionId],
    ];

    let yPos = 80;
    details.forEach(([label, value]) => {
      doc.setFont("helvetica", "bold");
      doc.text(label + ":", 20, yPos);
      doc.setFont("helvetica", "normal");
      doc.text(value, 80, yPos);
      yPos += 10;
    });

    // Footer
    doc.setDrawColor(226, 232, 240);
    doc.line(20, 160, 190, 160);
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text("This is a computer-generated receipt and does not require a signature.", 20, 170);
    doc.text("EduPay Pakistan - Securing the future of education payments.", 20, 175);
    doc.text("For support, contact support@edupay.pk", 20, 180);

    doc.save(`EduPay_Receipt_${transactionId}.pdf`);
  };

  return (
    <div className="flex flex-col items-center justify-center py-8 space-y-8 text-center animate-in fade-in zoom-in duration-500">
      <div className="relative">
        <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center border-4 border-emerald-100">
          <BadgeCheck size={48} className="text-emerald-500" />
        </div>
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring" }}
          className="absolute -top-1 -right-1 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm border border-emerald-100"
        >
          <CheckCircle2 size={20} className="text-emerald-500" />
        </motion.div>
      </div>

      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight text-on-surface">Payment Successful!</h2>
        <p className="text-on-surface-variant text-sm max-w-[280px] mx-auto leading-relaxed">
          Your transaction has been confirmed by <span className="font-bold text-on-surface">NUST Islamabad</span>.
        </p>
      </div>

      <div className="w-full bg-white border border-outline-variant rounded-2xl p-6 shadow-sm space-y-4">
        <div className="flex justify-between items-center py-2 border-b border-outline-variant/30 text-xs">
          <span className="font-bold uppercase text-outline tracking-widest">Amount</span>
          <span className="font-black text-on-surface">PKR 75,400</span>
        </div>
        <div className="flex justify-between items-center py-2 text-xs">
          <span className="font-bold uppercase text-outline tracking-widest">Date</span>
          <span className="font-black text-on-surface">{new Date().toLocaleDateString('en-PK', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
        </div>
      </div>

      <div className="w-full flex flex-col gap-3">
        <button 
          onClick={generateReceipt}
          className="w-full h-14 bg-primary text-white rounded-xl font-semibold flex items-center justify-center gap-3 hover:brightness-110 active:scale-[0.98] transition-all shadow-sm"
        >
          <HistoryIcon size={20} /> Download PDF Receipt
        </button>
        <button 
          onClick={() => navigate("/")}
          className="w-full h-14 bg-white border border-outline-variant text-on-surface-variant rounded-xl font-semibold hover:bg-surface-variant transition-all active:scale-[0.98]"
        >
          Back to Dashboard
        </button>
      </div>

      <div className="flex items-center gap-2 pt-4 text-[10px] font-bold text-outline uppercase tracking-widest">
        <ShieldCheck size={14} className="text-secondary" /> Secure Transaction ID: {Math.random().toString(36).substring(7).toUpperCase()}
      </div>
    </div>
  );
};

const HistoryPage = () => {
  const transactions = [
    { school: "LUMS University", amount: "75,400", date: "Oct 24, 2023", status: "Success" },
    { school: "Punjab University", amount: "45,000", date: "Aug 12, 2023", status: "Success" },
  ];

  const downloadPastReceipt = (tx: any) => {
    const doc = new jsPDF();
    const transactionId = "TXN-HIST-" + Math.random().toString(36).substring(2, 6).toUpperCase();

    doc.setFillColor(15, 23, 42); 
    doc.rect(0, 0, 210, 40, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont("helvetica", "bold");
    doc.text("EduPay Pakistan", 20, 25);
    doc.setFontSize(10);
    doc.text("Past Payment Receipt", 20, 32);

    doc.setTextColor(15, 23, 42);
    doc.setFontSize(12);
    const details = [
      ["Institution", tx.school],
      ["Student Name", "Ahmed Hassan"],
      ["Amount Paid", `PKR ${tx.amount}`],
      ["Payment Date", tx.date],
      ["Status", tx.status.toUpperCase()],
      ["Transaction ID", transactionId],
    ];

    let yPos = 60;
    details.forEach(([label, value]) => {
      doc.setFont("helvetica", "bold");
      doc.text(label + ":", 20, yPos);
      doc.setFont("helvetica", "normal");
      doc.text(value, 80, yPos);
      yPos += 10;
    });

    doc.save(`Receipt_${tx.school.replace(/\s+/g, '_')}.pdf`);
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Payment History</h2>
      <div className="space-y-3">
        {transactions.map((tx, i) => (
          <div key={i} className="p-5 bg-white border border-outline-variant rounded-2xl flex items-center justify-between shadow-sm group">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center text-on-surface-variant group-hover:bg-primary/5 group-hover:text-primary transition-colors">
                <HistoryIcon size={20} />
              </div>
              <div>
                <h4 className="font-bold text-on-surface text-sm uppercase">{tx.school}</h4>
                <p className="text-xs text-on-surface-variant">{tx.date}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="font-black text-primary">PKR {tx.amount}</p>
                <span className="text-[10px] font-bold text-secondary uppercase tracking-widest">{tx.status}</span>
              </div>
              <button 
                onClick={() => downloadPastReceipt(tx)}
                className="p-2 bg-surface-variant rounded-lg text-on-surface-variant hover:bg-primary/10 hover:text-primary transition-all"
                title="Download Receipt"
              >
                <HistoryIcon size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ProfilePage = () => (
  <div className="space-y-8 py-4">
    <div className="flex flex-col items-center gap-4">
      <div className="w-32 h-32 rounded-full border-4 border-primary-container/30 p-1">
        <div className="w-full h-full rounded-full bg-surface-variant flex items-center justify-center overflow-hidden">
          <User size={64} className="text-outline" />
        </div>
      </div>
      <div className="text-center">
        <h2 className="text-2xl font-bold">Ahmed Hassan</h2>
        <p className="text-sm text-on-surface-variant">ahmed.h@university.edu.pk</p>
      </div>
      <Link to="/" className="w-full h-12 flex items-center justify-center gap-2 rounded-xl bg-error/10 text-error font-bold text-sm">
        <XCircle size={18} /> Logout Account
      </Link>
    </div>

    <div className="space-y-4">
      <h3 className="text-xs font-bold uppercase text-outline ml-1">Academic Info</h3>
      <div className="grid grid-cols-1 gap-3">
        {[
          { label: "University", val: "NUST Islamabad" },
          { label: "Program", val: "BS Computer Science" },
        ].map((item, i) => (
          <div key={i} className="p-4 bg-white border border-outline-variant rounded-2xl flex justify-between items-center">
            <span className="text-xs font-bold text-on-surface-variant uppercase">{item.label}</span>
            <span className="font-bold text-on-surface">{item.val}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const Layout = ({ children, isDark, toggle }: { children: ReactNode; isDark: boolean; toggle: () => void }) => (
  <div className={`min-h-screen ${isDark ? 'dark' : ''} bg-surface-variant pb-32 font-sans antialiased transition-colors duration-200`}>
    <TopAppBar isDark={isDark} toggle={toggle} />
    <main className="pt-24 px-8 max-w-lg mx-auto">
      <AnimatePresence mode="wait">
        <motion.div
           key={useLocation().pathname} // Using location key for proper layout transitions
           initial={{ opacity: 0, y: 10 }}
           animate={{ opacity: 1, y: 0 }}
           exit={{ opacity: 0, y: -10 }}
           transition={{ duration: 0.2, ease: "easeOut" }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </main>
    <BottomNav />
  </div>
);

const AppRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
      >
        <Routes location={location}>
          <Route path="/" element={<Welcome />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/verify/:id" element={<VerifyStudent />} />
          <Route path="/verify" element={<VerifyStudent />} />
          <Route path="/fee" element={<FeeDashboard />} />
          <Route path="/pay" element={<PaymentMethod />} />
          <Route path="/success" element={<SuccessPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
};

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("eduPayTheme");
    return saved === "dark" || (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches);
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("eduPayTheme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("eduPayTheme", "light");
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <BrowserRouter>
      <Layout isDark={isDark} toggle={toggleTheme}>
        <AppRoutes />
      </Layout>
    </BrowserRouter>
  );
}
