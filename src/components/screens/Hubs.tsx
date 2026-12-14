import React from 'react';
import { BookMarked, BookOpen, Gamepad2, Headphones, Layers, MessageSquareQuote, Mic, PenTool } from 'lucide-react';
import { HSKLevel } from '../../types';
import { getLevelConfig } from '../../data/hskRegistry';
import { SITUATIONAL_PACKS } from '../../data/situations';
import { Screen } from '../../utils/router';
import { Page, ScreenHeader } from '../shell/AppShell';
import { NavRow, SectionTitle } from '../ui';

interface HubProps {
  level: HSKLevel;
  onNavigate: (screen: Screen) => void;
}

export const LearnHub: React.FC<HubProps> = ({ level, onNavigate }) => {
  const config = getLevelConfig(level);
  const dialogueCount = SITUATIONAL_PACKS.filter((d) => (d.level || 1) === level).length;
  return (
    <Page>
      <ScreenHeader title="Learn" subtitle={`Everything in ${config.name}, the HSK 3.0 syllabus.`} />
      <div className="space-y-3">
        <NavRow
          icon={BookOpen}
          title="Words"
          meta={`${config.totalWords.toLocaleString()} words`}
          description="Search, filter by topic and tone, and open any word for examples and writing practice."
          onClick={() => onNavigate('learn/words')}
        />
        <NavRow
          icon={MessageSquareQuote}
          title="Dialogues"
          meta={`${dialogueCount} at ${config.name}`}
          description="Short real-life conversations: shops, taxis, doctors, work. Tap any line to hear it."
          onClick={() => onNavigate('learn/dialogues')}
        />
      </div>
    </Page>
  );
};

export const PracticeHub: React.FC<HubProps> = ({ level, onNavigate }) => {
  const config = getLevelConfig(level);
  return (
    <Page>
      <ScreenHeader title="Practice" subtitle={`Train each skill with ${config.name} words.`} />

      <SectionTitle>Skills</SectionTitle>
      <div className="grid sm:grid-cols-2 gap-3 mb-8">
        <NavRow
          icon={Headphones}
          title="Listening"
          description="Hear a word or tone and choose the answer."
          onClick={() => onNavigate('practice/listening')}
        />
        <NavRow
          icon={BookMarked}
          title="Reading"
          description="Fill the gap, check the meaning, true or false."
          onClick={() => onNavigate('practice/reading')}
        />
        <NavRow
          icon={PenTool}
          title="Writing"
          description="Type the word in pinyin, or draw it on a grid."
          onClick={() => onNavigate('practice/writing')}
        />
        <NavRow
          icon={Mic}
          title="Speaking"
          meta="Beta"
          description="Say a word aloud. Works best in Chrome and Edge."
          onClick={() => onNavigate('practice/speaking')}
        />
      </div>

      <SectionTitle>More</SectionTitle>
      <div className="grid sm:grid-cols-2 gap-3">
        <NavRow
          icon={Layers}
          title="Flashcards"
          description="Choose your own deck: a topic, hard words or favourites."
          onClick={() => onNavigate('practice/flashcards')}
        />
        <NavRow
          icon={Gamepad2}
          title="Games"
          description="Quick timed rounds when you want a break."
          onClick={() => onNavigate('practice/games')}
        />
      </div>
    </Page>
  );
};
