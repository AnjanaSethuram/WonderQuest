import React, { useState } from 'react';
import { CelebrationBurst } from './components/CelebrationBurst';
import { BadgesModal } from './components/BadgesModal';
import { CertificateModal } from './components/CertificateModal';
import { LandingScreen } from './components/LandingScreen';
import { SubjectDashboard } from './components/SubjectDashboard';
import { TopicHub } from './components/TopicHub';
import { TopNav } from './components/TopNav';
import { ProgressProvider, useProgress } from './context/ProgressContext';
import { SUBJECT_META } from './data/curriculumIndex';
import type { ActiveAge, SubjectId, TopicDefinition } from './types/curriculum';

function AcademyAppContent() {
  const { progress, setSelectedAge, celebrationKey, getSubjectStats } = useProgress();

  const [view, setView] = useState<'landing' | 'dashboard' | 'topic'>('landing');
  const [activeSubject, setActiveSubject] = useState<SubjectId>('english');
  const [activeTopic, setActiveTopic] = useState<TopicDefinition | null>(null);
  const [showBadges, setShowBadges] = useState(false);
  const [certificateTarget, setCertificateTarget] = useState<SubjectId | null>(null);

  const handleSelectAge = (age: ActiveAge) => {
    setSelectedAge(age);
    setView('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenTopic = (topic: TopicDefinition) => {
    setActiveTopic(topic);
    setView('topic');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCertificateCenter = () => {
    const subjects: SubjectId[] = ['english', 'mathematics', 'science'];
    const completedSubject = subjects.find(
      (s) => getSubjectStats(progress.selectedAge, s).isComplete
    );
    if (completedSubject) {
      setCertificateTarget(completedSubject);
    } else {
      setShowBadges(true);
    }
  };

  const certStats = certificateTarget
    ? getSubjectStats(progress.selectedAge, certificateTarget)
    : null;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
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
        onOpenCertificateCenter={handleOpenCertificateCenter}
      />

      <main className="flex-1">
        {view === 'landing' && <LandingScreen onSelectAge={handleSelectAge} />}

        {view === 'dashboard' && (
          <SubjectDashboard
            age={progress.selectedAge}
            subject={activeSubject}
            onChangeAge={(age) => setSelectedAge(age)}
            onChangeSubject={(sub) => setActiveSubject(sub)}
            onOpenTopic={handleOpenTopic}
            onOpenCertificate={(sub) => setCertificateTarget(sub)}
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
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-5 text-center text-xs text-slate-500 print:hidden">
        <div className="mx-auto max-w-6xl px-4 flex flex-wrap items-center justify-between gap-3">
          <span>WonderQuest Academy · Interactive Learning for Ages 6–12</span>
          <span>
            {SUBJECT_META.english.topics.length +
              SUBJECT_META.mathematics.topics.length +
              SUBJECT_META.science.topics.length}{' '}
            Interactive Topics · Progress Saved Locally
          </span>
        </div>
      </footer>

      {showBadges && (
        <BadgesModal
          onClose={() => setShowBadges(false)}
          onOpenCertificate={(sub) => {
            setShowBadges(false);
            setCertificateTarget(sub);
          }}
        />
      )}

      {certificateTarget && certStats && (
        <CertificateModal
          studentName={progress.studentName}
          age={progress.selectedAge}
          subject={certificateTarget}
          starsEarned={certStats.starsEarned}
          maxStars={certStats.maxStars}
          onClose={() => setCertificateTarget(null)}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <ProgressProvider>
      <AcademyAppContent />
    </ProgressProvider>
  );
}
