import React, { useState } from 'react';
import { BadgesModal } from './components/BadgesModal';
import { CelebrationBurst } from './components/CelebrationBurst';
import { CertificateModal } from './components/CertificateModal';
import { CustomizeBuddyModal } from './components/CustomizeBuddyModal';
import { LandingScreen } from './components/LandingScreen';
import { SubjectDashboard } from './components/SubjectDashboard';
import { TopicHub } from './components/TopicHub';
import { TopNav } from './components/TopNav';
import { ProgressProvider, useProgress } from './context/ProgressContext';
import { SpeechProvider } from './context/SpeechContext';
import { ALL_TOPICS } from './data/curriculumIndex';
import type { ActiveAge, SubjectId, TopicDefinition } from './types/curriculum';

function AcademyAppContent() {
  const {
    progress,
    setSelectedAge,
    celebrationKey,
    getSubjectStats,
    projectorMode,
  } = useProgress();

  const [view, setView] = useState<'landing' | 'dashboard' | 'topic'>('landing');
  const [activeSubject, setActiveSubject] = useState<SubjectId>('english');
  const [activeTopic, setActiveTopic] = useState<TopicDefinition | null>(null);
  const [showBadges, setShowBadges] = useState(false);
  const [showCustomizeBuddy, setShowCustomizeBuddy] = useState(false);
  const [certificateModal, setCertificateModal] = useState<{
    open: boolean;
    focusSubject?: SubjectId | null;
  }>({ open: false, focusSubject: null });

  const handleSelectAge = (age: ActiveAge) => {
    setSelectedAge(age);
    setView('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBrainGym = (age: ActiveAge) => {
    setSelectedAge(age);
    setActiveSubject('brain-gym');
    setView('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenTopic = (topic: TopicDefinition) => {
    setActiveTopic(topic);
    setView('topic');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCertificateCenter = (focusSubject?: SubjectId) => {
    if (focusSubject) {
      setCertificateModal({ open: true, focusSubject });
      return;
    }
    const subjects: SubjectId[] = ['english', 'mathematics', 'science', 'brain-gym'];
    const completedSubject = subjects.find(
      (s) => getSubjectStats(progress.selectedAge, s).isComplete
    );
    setCertificateModal({ open: true, focusSubject: completedSubject ?? null });
  };

  return (
    <div
      className={
        projectorMode
          ? 'min-h-screen flex flex-col projector-mode projector-scale bg-white text-slate-950'
          : 'min-h-screen flex flex-col bg-slate-50 text-slate-900'
      }
    >
      <CelebrationBurst triggerKey={celebrationKey} />

      <TopNav
        currentView={view}
        onGoHome={() => {
          setView('landing');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onGoSubjects={() => {
          setView('dashboard');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenBadges={() => setShowBadges(true)}
        onOpenCertificateCenter={() => handleOpenCertificateCenter()}
        onOpenCustomizeBuddy={() => setShowCustomizeBuddy(true)}
      />

      <main className={`flex-1 ${certificateModal.open ? 'no-print' : ''}`}>
        {view === 'landing' && (
          <LandingScreen
            onSelectAge={handleSelectAge}
            onOpenBrainGym={handleOpenBrainGym}
            onOpenCustomizeBuddy={() => setShowCustomizeBuddy(true)}
            onOpenCertificate={() => handleOpenCertificateCenter()}
          />
        )}

        {view === 'dashboard' && (
          <SubjectDashboard
            age={progress.selectedAge}
            subject={activeSubject}
            onChangeAge={(age) => setSelectedAge(age)}
            onChangeSubject={(sub) => setActiveSubject(sub)}
            onOpenTopic={handleOpenTopic}
            onOpenCertificate={(sub) => handleOpenCertificateCenter(sub)}
            onOpenCustomizeBuddy={() => setShowCustomizeBuddy(true)}
            onGoHome={() => setView('landing')}
          />
        )}

        {view === 'topic' && activeTopic && (
          <TopicHub
            age={progress.selectedAge}
            topic={activeTopic}
            onBack={() => {
              setView('dashboard');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenCertificate={(sub) => handleOpenCertificateCenter(sub)}
          />
        )}
      </main>

      {!projectorMode && (
        <footer className="no-print border-t border-slate-200 bg-white py-5 text-center text-xs text-slate-500">
          <div className="mx-auto max-w-6xl px-4 flex flex-wrap items-center justify-between gap-3">
            <span>WonderQuest Academy · Interactive Learning for Ages 6–12</span>
            <span>
              {ALL_TOPICS.length} Interactive Topics · Progress Saved Locally
            </span>
          </div>
        </footer>
      )}

      {showBadges && (
        <BadgesModal
          onClose={() => setShowBadges(false)}
          onOpenCertificate={(sub) => {
            setShowBadges(false);
            setCertificateModal({ open: true, focusSubject: sub });
          }}
        />
      )}

      {showCustomizeBuddy && (
        <CustomizeBuddyModal onClose={() => setShowCustomizeBuddy(false)} />
      )}

      {certificateModal.open && (
        <CertificateModal
          age={progress.selectedAge}
          focusSubject={certificateModal.focusSubject}
          onClose={() => setCertificateModal({ open: false, focusSubject: null })}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <ProgressProvider>
      <SpeechProvider>
        <AcademyAppContent />
      </SpeechProvider>
    </ProgressProvider>
  );
}
