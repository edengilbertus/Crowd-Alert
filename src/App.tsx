import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, AlertCircle, Plus, Settings, Home, Activity, 
  ChevronRight, Camera, ArrowLeft, Search, Map as MapIcon, 
  User, ShieldAlert, Navigation, Filter, PhoneCall
} from 'lucide-react';

type View = 'alerts' | 'map' | 'report' | 'profile';
type RiskLevel = 'all' | 'high' | 'medium' | 'low';

// Material You 3 Theme Colors (Expressive Purple/Indigo Baseline)
const theme = {
  primary: '#6750A4',
  onPrimary: '#FFFFFF',
  primaryContainer: '#EADDFF',
  onPrimaryContainer: '#21005D',
  secondaryContainer: '#E8DEF8',
  onSecondaryContainer: '#1D192B',
  tertiaryContainer: '#FFD8E4',
  onTertiaryContainer: '#31111D',
  error: '#B3261E',
  errorContainer: '#F9DEDC',
  onErrorContainer: '#410E0B',
  surface: '#FEF7FF',
  surfaceVariant: '#E7E0EC',
  onSurfaceVariant: '#49454F',
  outline: '#79747E',
  outlineVariant: '#CAC4D0',
};

export default function App() {
  const [currentView, setCurrentView] = useState<View>('alerts');

  return (
    <div className="min-h-screen bg-[#FEF7FF] text-[#1D1B20] font-sans flex justify-center selection:bg-[#EADDFF] selection:text-[#21005D]">
      {/* Mobile container constraint */}
      <div className="w-full max-w-md bg-[#FEF7FF] min-h-screen relative shadow-2xl overflow-hidden flex flex-col">
        
        {/* Dynamic Views */}
        {currentView === 'alerts' && <AlertsView />}
        {currentView === 'map' && <MapView />}
        {currentView === 'report' && <ReportView onBack={() => setCurrentView('alerts')} />}
        {currentView === 'profile' && <ProfileView />}

        {/* Floating Divided Navigation - Expressive MD3 */}
        <AnimatePresence>
          {currentView !== 'report' && (
            <motion.div 
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
              className="absolute bottom-6 left-4 right-4 flex items-center justify-between z-50 pointer-events-none"
            >
              {/* Left Segment */}
              <div className="flex items-center bg-[#F3EDF7]/95 backdrop-blur-md rounded-[24px] shadow-lg px-1 py-1 pointer-events-auto border border-[#FFFFFF]/60">
                <NavButton icon={<Home />} label="Alerts" isActive={currentView === 'alerts'} onClick={() => setCurrentView('alerts')} />
                <NavButton icon={<MapIcon />} label="Map" isActive={currentView === 'map'} onClick={() => setCurrentView('map')} />
              </div>

              {/* Center FAB */}
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                onClick={() => setCurrentView('report')}
                className="w-16 h-16 bg-gradient-to-br from-[#EADDFF] to-[#D0BCFF] text-[#21005D] rounded-[20px] shadow-xl flex items-center justify-center pointer-events-auto shrink-0 border border-[#FFFFFF]/50"
              >
                <Plus className="w-8 h-8" />
              </motion.button>

              {/* Right Segment */}
              <div className="flex items-center bg-[#F3EDF7]/95 backdrop-blur-md rounded-[24px] shadow-lg px-1 py-1 pointer-events-auto border border-[#FFFFFF]/60">
                <NavButton icon={<Activity />} label="Feed" isActive={false} onClick={() => {}} />
                <NavButton icon={<User />} label="Profile" isActive={currentView === 'profile'} onClick={() => setCurrentView('profile')} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// --- Components ---

function NavButton({ icon, label, isActive, onClick }: { icon: React.ReactNode, label: string, isActive: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="flex flex-col items-center justify-center w-14 h-14 gap-0.5 group relative"
    >
      <div className="relative flex items-center justify-center h-8 w-14 rounded-full z-10">
        {isActive && (
          <motion.div
            layoutId="activeNavBackground"
            className="absolute inset-0 bg-[#EADDFF] rounded-full -z-10"
            transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
          />
        )}
        {!isActive && (
          <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 bg-[#E7E0EC] transition-opacity duration-300 -z-10 w-10 mx-auto" />
        )}
        <motion.div 
          animate={{ scale: isActive ? 1.1 : 1 }}
          transition={{ type: "spring", bounce: 0.4, duration: 0.5 }}
          className={`[&>svg]:w-5 [&>svg]:h-5 ${isActive ? '[&>svg]:fill-[#EADDFF] [&>svg]:stroke-[2px] text-[#21005D]' : '[&>svg]:stroke-[1.5px] text-[#49454F]'}`}
        >
          {icon}
        </motion.div>
      </div>
      <span className={`text-[11px] font-medium tracking-wide transition-all duration-300 ${isActive ? 'text-[#1D1B20] opacity-100' : 'text-[#49454F] opacity-80'}`}>{label}</span>
    </button>
  );
}

function AlertsView() {
  const [filter, setFilter] = useState<RiskLevel>('all');

  return (
    <div className="flex-1 overflow-y-auto pb-32">
      {/* Top App Bar - MD3 Large */}
      <div className="px-4 pt-12 pb-4 bg-[#FEF7FF] sticky top-0 z-10">
        <div className="flex items-center justify-between mb-4 h-16">
          <h1 className="text-[32px] leading-[40px] font-normal text-[#1D1B20]">Alerts</h1>
          <div className="flex gap-2">
            <button className="w-12 h-12 rounded-full flex items-center justify-center text-[#49454F] hover:bg-[#E7E0EC] transition-colors">
              <Search className="w-6 h-6" />
            </button>
            <button className="w-12 h-12 rounded-full flex items-center justify-center text-[#49454F] hover:bg-[#E7E0EC] transition-colors">
              <Filter className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* MD3 Filter Chips */}
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
          {(['all', 'high', 'medium', 'low'] as RiskLevel[]).map((level) => {
            const isSelected = filter === level;
            return (
              <button
                key={level}
                onClick={() => setFilter(level)}
                className={`h-8 px-4 rounded-lg flex items-center text-[14px] font-medium capitalize transition-colors shrink-0 ${
                  isSelected 
                    ? 'bg-[#E8DEF8] text-[#1D192B] border border-transparent' 
                    : 'bg-transparent text-[#49454F] border border-[#79747E]'
                }`}
              >
                {isSelected && <div className="w-4 h-4 mr-2"><CheckIcon /></div>}
                {level} {level === 'high' && '(2)'}
              </button>
            );
          })}
        </div>
      </div>

      {/* Alert List */}
      <div className="px-4 space-y-3">
        <AlertCard 
          title="Armed Robbery" 
          location="Pembroke Pines" 
          time="2 hours ago" 
          distance="2.3km away"
          risk="High"
          image="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop"
        />
        <AlertCard 
          title="Grand Theft Auto" 
          location="Grand Theft Auto" 
          time="5 hours ago" 
          distance="4.5km away"
          risk="High"
          image="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop"
        />
        <AlertCard 
          title="Suspicious Activity" 
          location="Downtown Metro" 
          time="10 hours ago" 
          distance="1.2km away"
          risk="Medium"
        />
      </div>
    </div>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  );
}

function AlertCard({ title, location, time, distance, risk, image }: { title: string, location: string, time: string, distance: string, risk: 'High' | 'Medium' | 'Low', image?: string }) {
  const isHigh = risk === 'High';
  
  return (
    <div className="bg-[#F3EDF7] p-4 rounded-[28px] flex flex-col gap-4 shadow-sm">
      <div className="flex gap-4 items-center">
        {image ? (
          <img src={image} alt="Suspect" className="w-16 h-16 rounded-[16px] object-cover bg-[#E7E0EC]" referrerPolicy="no-referrer" />
        ) : (
          <div className="w-16 h-16 rounded-[16px] bg-[#E7E0EC] flex items-center justify-center">
            <AlertCircle className="w-8 h-8 text-[#49454F]" />
          </div>
        )}
        <div className="flex-1">
          <h3 className="text-[16px] leading-[24px] font-medium text-[#1D1B20] mb-1">{title}</h3>
          <p className="text-[14px] leading-[20px] text-[#49454F]">{location}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className={`px-3 py-1 rounded-lg text-[12px] font-medium flex items-center gap-2 ${
          isHigh ? 'bg-[#F9DEDC] text-[#410E0B]' : 'bg-[#FFD8E4] text-[#31111D]'
        }`}>
          <div className={`w-2 h-2 rounded-full ${isHigh ? 'bg-[#B3261E]' : 'bg-[#7D5260]'}`} />
          {risk}
        </div>
        <span className="text-[12px] font-medium text-[#49454F]">{distance}</span>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-[#CAC4D0]/50 mt-1">
        <div className="flex items-center gap-1.5 text-[12px] font-medium text-[#49454F]">
          <MapPin className="w-4 h-4" />
          {time}
        </div>
        <button className="text-[14px] font-medium text-[#6750A4] flex items-center gap-1 hover:bg-[#EADDFF]/50 px-3 py-1.5 rounded-full transition-colors">
          View Details
        </button>
      </div>
    </div>
  );
}

function MapView() {
  return (
    <div className="flex-1 relative bg-[#E7E0EC] overflow-hidden">
      {/* Fake Map Background */}
      <div className="absolute inset-0 opacity-40" style={{
        backgroundImage: 'radial-gradient(#79747E 1px, transparent 1px)',
        backgroundSize: '24px 24px'
      }} />
      
      {/* Top Controls - MD3 Small App Bar */}
      <div className="absolute top-12 left-4 right-4 flex justify-between z-10">
        <div className="w-12 h-12 bg-[#FEF7FF] rounded-full shadow-sm flex items-center justify-center text-[#49454F]">
          <Filter className="w-6 h-6" />
        </div>
        <div className="bg-[#FEF7FF] rounded-full shadow-sm flex items-center p-1">
          <button className="px-6 py-2 bg-[#EADDFF] text-[#21005D] text-[14px] font-medium rounded-full">Map</button>
          <button className="px-6 py-2 text-[#49454F] text-[14px] font-medium rounded-full hover:bg-[#E7E0EC]">List</button>
        </div>
        <div className="w-12 h-12 bg-[#FEF7FF] rounded-full shadow-sm flex items-center justify-center text-[#49454F]">
          <Settings className="w-6 h-6" />
        </div>
      </div>

      {/* Danger Zones (Overlays) */}
      <div className="absolute top-1/3 left-1/4 w-48 h-48 bg-[#B3261E]/10 rounded-full flex items-center justify-center -translate-x-1/2 -translate-y-1/2">
        <div className="w-24 h-24 bg-[#B3261E]/20 rounded-full flex items-center justify-center">
          <div className="w-4 h-4 bg-[#B3261E] rounded-full ring-4 ring-[#FEF7FF] shadow-sm" />
        </div>
      </div>

      {/* User Location Pin */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
        <div className="w-14 h-14 bg-[#FEF7FF] rounded-full p-1 shadow-md ring-4 ring-[#EADDFF]/50">
          <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop" alt="You" className="w-full h-full rounded-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#6750A4] rounded-full ring-2 ring-[#FEF7FF]" />
      </div>

      {/* Floating Action Button - Alert Police */}
      <div className="absolute bottom-32 left-1/2 -translate-x-1/2 z-20">
        <button className="bg-[#B3261E] text-[#FFFFFF] px-6 py-4 rounded-[16px] font-medium text-[14px] shadow-md flex items-center gap-2 hover:bg-[#8C1D18] transition-colors">
          <ShieldAlert className="w-5 h-5" />
          Alert Police
        </button>
      </div>
    </div>
  );
}

function ReportView({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex-1 flex flex-col bg-[#FEF7FF] overflow-y-auto pb-8">
      {/* Top App Bar - MD3 Small */}
      <div className="px-2 pt-12 pb-2 flex items-center sticky top-0 bg-[#FEF7FF] z-10">
        <button onClick={onBack} className="w-12 h-12 rounded-full flex items-center justify-center hover:bg-[#E7E0EC] transition-colors text-[#1D1B20]">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h2 className="text-[22px] leading-[28px] font-normal ml-2">Report Incident</h2>
      </div>

      <div className="p-4 space-y-6">
        {/* Image Upload - MD3 Card Style */}
        <div className="w-full h-48 bg-[#F3EDF7] rounded-[28px] flex flex-col items-center justify-center text-[#49454F] hover:bg-[#E7E0EC] transition-colors cursor-pointer">
          <Camera className="w-8 h-8 mb-2" />
          <span className="text-[14px] font-medium">Add Evidence Photo</span>
        </div>

        {/* Form Fields - MD3 Filled Text Fields */}
        <div className="space-y-4">
          <div className="relative bg-[#F3EDF7] rounded-t-[4px] border-b border-[#49454F] px-4 pt-6 pb-2">
            <label className="absolute top-2 left-4 text-[12px] text-[#6750A4] font-medium">Incident Type</label>
            <select className="w-full bg-transparent outline-none text-[16px] text-[#1D1B20] appearance-none">
              <option>Suspicious Activity</option>
              <option>Theft / Robbery</option>
              <option>Assault</option>
              <option>Traffic Accident</option>
            </select>
            <ChevronRight className="w-5 h-5 text-[#49454F] absolute right-4 top-1/2 rotate-90 pointer-events-none" />
          </div>

          <div className="relative bg-[#F3EDF7] rounded-t-[4px] border-b border-[#49454F] px-4 pt-6 pb-2">
            <label className="absolute top-2 left-4 text-[12px] text-[#6750A4] font-medium">Location</label>
            <input type="text" defaultValue="Current Location" className="w-full bg-transparent outline-none text-[16px] text-[#1D1B20]" />
            <Navigation className="w-5 h-5 text-[#6750A4] absolute right-4 top-1/2" />
          </div>

          <div className="relative bg-[#F3EDF7] rounded-t-[4px] border-b border-[#49454F] px-4 pt-6 pb-2">
            <label className="absolute top-2 left-4 text-[12px] text-[#6750A4] font-medium">Description</label>
            <textarea placeholder="Provide details..." className="w-full bg-transparent outline-none text-[16px] text-[#1D1B20] resize-none min-h-[100px] placeholder:text-[#49454F]" />
          </div>
        </div>

        {/* Emergency Toggle - MD3 List Item */}
        <div className="flex items-center justify-between p-4 rounded-[28px] bg-[#F9DEDC]">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-[#B3261E] rounded-full flex items-center justify-center">
              <PhoneCall className="w-5 h-5 text-[#FFFFFF]" />
            </div>
            <div>
              <h4 className="font-medium text-[16px] text-[#410E0B]">Dispatch Police</h4>
              <p className="text-[14px] text-[#410E0B]/80">Alert authorities immediately</p>
            </div>
          </div>
          {/* MD3 Switch */}
          <div className="w-[52px] h-[32px] bg-[#B3261E] rounded-full relative cursor-pointer">
            <div className="w-6 h-6 bg-[#FFFFFF] rounded-full absolute top-1 right-1" />
          </div>
        </div>

        <button 
          onClick={onBack}
          className="w-full h-14 bg-[#6750A4] text-[#FFFFFF] font-medium rounded-full text-[14px] shadow-sm hover:bg-[#4F378B] transition-colors mt-4"
        >
          Submit Report
        </button>
      </div>
    </div>
  );
}

function ProfileView() {
  return (
    <div className="flex-1 flex flex-col bg-[#FEF7FF] overflow-y-auto pb-32">
      {/* Top App Bar - MD3 Large */}
      <div className="px-4 pt-12 pb-4 bg-[#FEF7FF] sticky top-0 z-10">
        <div className="flex items-center justify-between mb-4 h-16">
          <h1 className="text-[32px] leading-[40px] font-normal text-[#1D1B20]">Profile</h1>
          <button className="w-12 h-12 rounded-full flex items-center justify-center text-[#49454F] hover:bg-[#E7E0EC] transition-colors">
            <Settings className="w-6 h-6" />
          </button>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* User Card - MD3 Elevated Card */}
        <div className="bg-[#F3EDF7] rounded-[28px] p-6 flex flex-col items-center text-center shadow-sm">
          <div className="w-24 h-24 rounded-full mb-4">
            <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop" alt="Profile" className="w-full h-full rounded-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <h3 className="text-[22px] leading-[28px] font-normal text-[#1D1B20] mb-1">Rohit Sharma</h3>
          <p className="text-[14px] font-medium text-[#49454F] mb-6">Verified Citizen</p>
          
          <div className="flex w-full gap-4">
            <div className="flex-1 bg-[#FEF7FF] rounded-[16px] p-4">
              <div className="text-[24px] font-normal text-[#1D1B20] mb-1">12</div>
              <div className="text-[12px] font-medium text-[#49454F]">Reports</div>
            </div>
            <div className="flex-1 bg-[#FEF7FF] rounded-[16px] p-4">
              <div className="text-[24px] font-normal text-[#1D1B20] mb-1">4.9</div>
              <div className="text-[12px] font-medium text-[#49454F]">Trust Score</div>
            </div>
          </div>
        </div>

        {/* Settings List - MD3 List */}
        <div className="bg-[#F3EDF7] rounded-[28px] overflow-hidden shadow-sm">
          <SettingRow icon={<ShieldAlert />} label="Emergency Contacts" />
          <SettingRow icon={<MapPin />} label="Safe Zones" value="3 Active" />
          <SettingRow icon={<Activity />} label="Alert Preferences" border={false} />
        </div>
      </div>
    </div>
  );
}

function SettingRow({ icon, label, value, border = true }: { icon: React.ReactNode, label: string, value?: string, border?: boolean }) {
  return (
    <div className={`p-4 flex items-center justify-between bg-[#F3EDF7] hover:bg-[#E7E0EC] transition-colors cursor-pointer ${border ? 'border-b border-[#CAC4D0]/50' : ''}`}>
      <div className="flex items-center gap-4">
        <div className="text-[#49454F]">
          {React.cloneElement(icon as React.ReactElement, { className: 'w-6 h-6' })}
        </div>
        <span className="text-[16px] font-medium text-[#1D1B20]">{label}</span>
      </div>
      <div className="flex items-center gap-3">
        {value && <span className="text-[14px] font-medium text-[#49454F]">{value}</span>}
        <ChevronRight className="w-5 h-5 text-[#49454F]" />
      </div>
    </div>
  );
}
