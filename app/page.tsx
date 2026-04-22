'use client';

import { QuestionCard } from '@/components/features/QuestionCard';
import { FilterItem } from '@/components/features/FilterList';
import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';
import { useState } from 'react';

export default function Home() {
  const [votes, setVotes] = useState(42);
  const [hasVoted, setHasVoted] = useState(false);

  // Filter state
  const [classFilters, setClassFilters] = useState<FilterItem[]>([
    { id: '9a', label: '9.A', active: false },
    { id: '10b', label: '10.B', active: true },
    { id: '11b', label: '11.B', active: false },
    { id: '12b', label: '12.B', active: false },
  ]);

  const [subjectFilters, setSubjectFilters] = useState<FilterItem[]>([
    { id: 'math', label: 'MATEMATIKA', count: 24 },
    { id: 'physics', label: 'FIZIKA', count: 18 },
    { id: 'literature', label: 'IRODALOM', count: 12 },
    { id: 'history', label: 'TÖRTÉNELEM', count: 8 },
    { id: 'chemistry', label: 'KÉMIA', count: 15 },
  ]);

  const handleVote = () => {
    if (hasVoted) {
      setVotes(votes - 1);
      setHasVoted(false);
    } else {
      setVotes(votes + 1);
      setHasVoted(true);
    }
  };

  const handleClassFilterClick = (id: string) => {
    setClassFilters(
      classFilters.map((f) => ({ ...f, active: f.id === id ? !f.active : f.active }))
    );
  };

  const handleSubjectFilterClick = (id: string) => {
    alert(`Subject filter clicked: ${id}`);
  };
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header
        onSearch={(query) => console.log('Search:', query)}
        onProgressClick={() => alert('Progress clicked!')}
        onNewQuestionClick={() => alert('New question clicked!')}
        onProfileClick={() => alert('Profile clicked!')}
      />

      <div className="max-w-7xl mx-auto p-8">
        {/* Main Layout with Sidebar */}
        <div className="flex gap-8">
          <Sidebar
            classFilters={classFilters}
            subjectFilters={subjectFilters}
            onClassFilterClick={handleClassFilterClick}
            onSubjectFilterClick={handleSubjectFilterClick}
          />

          {/* Main Content */}
          <div className="flex-1 space-y-6">
            <QuestionCard
              tags={[
                { label: '10.B' },
                { label: 'FIZIKA' },
                { label: 'VIZSGA FELKÉSZÜLÉS', variant: 'outlined' },
              ]}
              timeAgo="2 PERCE"
              title="Valaki el tudná magyarázni a különbséget a centripetális és a centrifugális erő között? Mindig összekeverem őket a 45. oldalon lévő körmozgásos feladatoknál."
              votes={votes}
              hasVoted={hasVoted}
              onVote={handleVote}
              answerCount={8}
              answerPreview={{
                title: 'AI GYORS ÖSSZEFOGLALÓ',
                content:
                  'A felhasználó a körmozgás erőivel (centripetális vs centrifugális) kapcsolatban bizonytalankodik, kifejezetten a 45. oldali feladatokra fókuszálva.',
              }}
              onAnswer={() => alert('Válaszolok!')}
              onShare={() => alert('Megosztás!')}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
