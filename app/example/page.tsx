'use client';

import { Button } from '@/components/ui/Button';
import { Tag } from '@/components/ui/Tag';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { QuestionCard } from '@/components/features/QuestionCard';
import { FilterList, FilterItem } from '@/components/features/FilterList';
import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';
import { Modal } from '@/components/features/Modal';
import { useState } from 'react';

export default function ExamplePage() {
  const [searchValue, setSearchValue] = useState('');
  const [textareaValue, setTextareaValue] = useState('');
  const [votes, setVotes] = useState(42);
  const [hasVoted, setHasVoted] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [questionText, setQuestionText] = useState('');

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

  const handleModalSubmit = () => {
    alert(`Question submitted: ${questionText}`);
    setIsModalOpen(false);
    setQuestionText('');
  };
  return (
    <div className="min-h-screen bg-background">
      {/* Header Component Example */}
      <Header
        onSearch={(query) => console.log('Search:', query)}
        onProgressClick={() => alert('Progress clicked!')}
        onNewQuestionClick={() => setIsModalOpen(true)}
        onProfileClick={() => alert('Profile clicked!')}
      />

      <div className="max-w-7xl mx-auto p-8">
        {/* Info Banner */}
        <div className="mb-8 bg-accent/10 border border-accent/30 rounded-xl p-6">
          <h1 className="text-2xl font-bold mb-1 text-foreground">HelpFlow Component Library</h1>
          <p className="text-sm text-slate-600">Building blocks for the student workshop - Try the header search and "+ ÚJ" button!</p>
        </div>

        {/* Layout Example with Sidebar */}
        <div className="flex gap-8 mb-8">
          <Sidebar
            classFilters={classFilters}
            subjectFilters={subjectFilters}
            onClassFilterClick={handleClassFilterClick}
            onSubjectFilterClick={handleSubjectFilterClick}
          />

          <div className="flex-1 space-y-8">

        {/* Button Examples */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold border-b border-slate-200 pb-2 text-foreground">Button Component</h2>

          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold mb-2">Variants</h3>
              <div className="flex gap-4 flex-wrap">
                <Button variant="primary">Primary Button</Button>
                <Button variant="secondary">Secondary Button</Button>
                <Button variant="accent">Accent Button</Button>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">Sizes</h3>
              <div className="flex gap-4 items-center flex-wrap">
                <Button size="small">Small</Button>
                <Button size="medium">Medium</Button>
                <Button size="large">Large</Button>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">States</h3>
              <div className="flex gap-4 flex-wrap">
                <Button>Normal</Button>
                <Button disabled>Disabled</Button>
              </div>
            </div>
          </div>
        </section>

        {/* Tag Examples */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold border-b border-slate-200 pb-2 text-foreground">Tag Component</h2>

          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold mb-2">Variants</h3>
              <div className="flex gap-2 flex-wrap">
                <Tag label="MATEMATIKA" />
                <Tag label="FIZIKA" />
                <Tag label="IRODALOM" />
                <Tag label="OUTLINED" variant="outlined" />
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">Sizes</h3>
              <div className="flex gap-2 items-center flex-wrap">
                <Tag label="SMALL TAG" size="small" />
                <Tag label="MEDIUM TAG" size="medium" />
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">Interactive</h3>
              <div className="flex gap-2 flex-wrap">
                <Tag label="CLICK ME" onClick={() => alert('Tag clicked!')} />
                <Tag label="9.A" onClick={() => alert('Class filter clicked!')} />
              </div>
            </div>
          </div>
        </section>

        {/* Card Examples */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold border-b border-slate-200 pb-2 text-foreground">Card Component</h2>

          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold mb-2">Variants</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card variant="default">
                  <p className="font-semibold">Default Card</p>
                  <p className="text-sm text-gray-600">Simple white background</p>
                </Card>
                <Card variant="outlined">
                  <p className="font-semibold">Outlined Card</p>
                  <p className="text-sm text-gray-600">With border</p>
                </Card>
                <Card variant="elevated">
                  <p className="font-semibold">Elevated Card</p>
                  <p className="text-sm text-gray-600">With shadow</p>
                </Card>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">Interactive Card</h3>
              <Card variant="outlined" onClick={() => alert('Card clicked!')}>
                <p className="font-semibold">Click me!</p>
                <p className="text-sm text-gray-600">This card has hover effects</p>
              </Card>
            </div>
          </div>
        </section>

        {/* Input Examples */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold border-b border-slate-200 pb-2 text-foreground">Input Component</h2>

          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold mb-2">Search Input</h3>
              <Input
                type="search"
                placeholder="Keresés az összes iskolában: tantárgy, tanár, kérdés..."
                value={searchValue}
                onChange={setSearchValue}
                fullWidth
              />
              {searchValue && <p className="text-sm text-gray-600 mt-2">You typed: {searchValue}</p>}
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">Sizes</h3>
              <div className="space-y-2">
                <Input size="small" placeholder="Small input" />
                <Input size="medium" placeholder="Medium input" />
                <Input size="large" placeholder="Large input" />
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">Textarea</h3>
              <Input
                type="textarea"
                placeholder="Fejtsd ki bővebben, miben tudsz segíteni..."
                value={textareaValue}
                onChange={setTextareaValue}
                fullWidth
                rows={4}
              />
            </div>
          </div>
        </section>

        {/* QuestionCard Examples */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold border-b border-slate-200 pb-2 text-foreground">QuestionCard Component</h2>

          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-3">Full Question Card with Answer Preview</h3>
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

            <div>
              <h3 className="text-lg font-semibold mb-3">Simple Question Card (No Answer)</h3>
              <QuestionCard
                tags={[
                  { label: 'MATEMATIKA' },
                  { label: '9.A', variant: 'outlined' },
                ]}
                timeAgo="15 PERCE"
                title="Hogyan számolom ki a másodfokú egyenlet megoldását?"
                details="A négyzetes képletet értem, de nem tudom, mikor kell használni a diszkriminánst."
                votes={12}
                answerCount={3}
                onVote={() => alert('Voted!')}
                onAnswer={() => alert('Válaszolok!')}
                onShare={() => alert('Megosztás!')}
              />
            </div>
          </div>
        </section>

        {/* FilterList Examples */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold border-b border-slate-200 pb-2 text-foreground">FilterList Component</h2>
          <p className="text-sm text-gray-600">
            The sidebar on the left uses FilterList components. Try clicking the class filters!
          </p>
        </section>

        {/* Modal Example Button */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold border-b border-slate-200 pb-2 text-foreground">Modal Component</h2>
          <p className="text-sm text-gray-600 mb-3">
            Click the "+ ÚJ" button in the header or the button below to see the modal:
          </p>
          <Button variant="accent" onClick={() => setIsModalOpen(true)}>
            OPEN MODAL EXAMPLE
          </Button>
        </section>
          </div>
        </div>
      </div>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        title="ÚJ SEGÍTSÉGKÉRÉS KÜLDÉSE"
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleModalSubmit}
        submitText="SEGÍTSÉGKÉRÉS BEKÜLDÉSE"
      >
        <div className="space-y-4">
          <div>
            <label className="block font-bold text-sm mb-2 uppercase">
              Válaszd ki a tantárgyat
            </label>
            <Input
              type="text"
              placeholder="MATEMATIKA"
              fullWidth
            />
          </div>
          <div>
            <label className="block font-bold text-sm mb-2 uppercase">
              Kategória / Tag
            </label>
            <Input
              type="text"
              placeholder="VIZSGA FELKÉSZÜLÉS"
              fullWidth
            />
          </div>
          <div>
            <label className="block font-bold text-sm mb-2 uppercase">
              Kérdésed vagy üzeneted
            </label>
            <Input
              type="textarea"
              placeholder="Fejtsd ki bővebben, miben tudsz segíteni..."
              value={questionText}
              onChange={setQuestionText}
              fullWidth
              rows={5}
            />
          </div>
          <div className="flex gap-4 text-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="w-4 h-4" />
              <span>ANONIM KÜLDÉS</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="w-4 h-4" />
              <span>CSATOLMÁNY</span>
            </label>
          </div>
        </div>
      </Modal>
    </div>
  );
}
