import React from 'react';
import { BookMarked, BookOpen, BookOpenText, Gamepad2, Headphones, Layers, MessageSquareQuote, Mic, PenTool, Blocks, Users } from 'lucide-react';
import { HSKLevel } from '../../types';
import { getLevelConfig } from '../../data/hskRegistry';
import { SITUATIONAL_PACKS } from '../../data/situations';
import { GRAMMAR_SYLLABUS } from '../../data/grammarSyllabus';
import { Screen } from '../../utils/router';
import { Page, ScreenHeader } from '../shell/AppShell';
import { NavRow, SectionTitle, SkillTile } from '../ui';

// Official grammar points per level (the lessons themselves load with the Grammar screen)
const GRAMMAR_COUNTS = GRAMMAR_SYLLABUS.reduce<Record<number, number>>((acc, g) => {
  acc[g.level] = (acc[g.level] ?? 0) + 1;
  return acc;
}, {});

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
      <div className="grid sm:grid-cols-2 gap-3">
        <SkillTile
          icon={BookOpen}
          tone="red"
          hanzi="词"
          title="Words"
          badge={`${config.totalWords.toLocaleString()}`}
          description="Search, filter by topic and tone, and open any word for examples and writing practice."
          onClick={() => onNavigate('learn/words')}
        />
        <SkillTile
          icon={MessageSquareQuote}
          tone="amber"
          hanzi="话"
          title="Dialogues"
          badge={`${dialogueCount}`}
          description="Real-life conversations: shops, taxis, doctors, work. Listen, then play a part with a native speaker."
          onClick={() => onNavigate('learn/dialogues')}
        />
        <NavRow
          icon={BookOpenText}
          tone="plum"
          title="Stories"
          meta={`5 short + 5 long at ${config.name}`}
          description="Graded reading with pinyin, English and audio. Every story uses only words up to your level."
          onClick={() => onNavigate('learn/stories')}
        />
        <NavRow
          icon={Blocks}
          tone="plum"
          title="Grammar"
          meta={`${GRAMMAR_COUNTS[level]} points at ${config.name}`}
          description="Every official grammar point, explained simply, with a Time & tense map for English speakers."
          onClick={() => onNavigate('learn/grammar')}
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
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        <SkillTile icon={Headphones} tone="blue" hanzi="听" title="Listening" description="Hear a word or tone and choose the answer." onClick={() => onNavigate('practice/listening')} />
        <SkillTile icon={Mic} tone="green" hanzi="说" title="Speaking" badge="Beta" description="Say a word aloud. Best in Chrome and Edge." onClick={() => onNavigate('practice/speaking')} />
        <SkillTile icon={PenTool} tone="amber" hanzi="写" title="Writing" description="Watch the stroke order, then write it yourself." onClick={() => onNavigate('practice/writing')} />
        <SkillTile icon={BookMarked} tone="plum" hanzi="读" title="Reading" description="Fill the gap, check the meaning, true or false." onClick={() => onNavigate('practice/reading')} />
      </div>

      <SectionTitle>More</SectionTitle>
      <div className="grid sm:grid-cols-2 gap-3">
        <NavRow
          icon={Users}
          tone="amber"
          title="Role-play"
          description="Take a part in a dialogue. The native voice plays the other person, and you answer."
          onClick={() => onNavigate('learn/dialogues')}
        />
        <NavRow
          icon={Layers}
          tone="red"
          title="Flashcards"
          description="Choose your own deck: a topic, hard words or favourites."
          onClick={() => onNavigate('practice/flashcards')}
        />
        <NavRow
          icon={Gamepad2}
          tone="teal"
          title="Games"
          description="Quick timed rounds when you want a break."
          onClick={() => onNavigate('practice/games')}
        />
      </div>
    </Page>
  );
};
