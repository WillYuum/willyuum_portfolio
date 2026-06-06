import { For, createMemo } from 'solid-js';
import type { Component } from 'solid-js';
import type { Game, Skill } from '../types/portfolio';
import GamesGrid from './GamesGrid';
import SkillCard from './SkillCard';

type SkillExplorerProps = {
  skills: Skill[];
  games: Game[];
  selectedSkillId: string | null;
  onSelectSkill: (skillId: string) => void;
  onClearSkill: () => void;
  onViewDetails: (gameId: string) => void;
};

const SkillExplorer: Component<SkillExplorerProps> = (props) => {
  const selectedSkillName = createMemo(() => {
    if (!props.selectedSkillId) {
      return 'All Skills';
    }

    const matchedSkill = props.skills.find((skill) => skill.id === props.selectedSkillId);
    return matchedSkill?.name ?? 'Selected Skill';
  });

  const gameCountForSkill = (skillId: string) =>
    props.games.filter((game) => game.skillIds.includes(skillId)).length;

  return (
    <div class="skill-explorer">
      <div class="section-heading">
        <h2>Learn about me quickly</h2>
        <p>Choose a skill to see the games that prove it, then open a game for contribution details.</p>
      </div>

      <div class="skills-grid" role="list" aria-label="Skill explorer">
        <For each={props.skills}>
          {(skill) => (
            <SkillCard
              skill={skill}
              gameCount={gameCountForSkill(skill.id)}
              selected={props.selectedSkillId === skill.id}
              onSelect={props.onSelectSkill}
            />
          )}
        </For>
      </div>

      <div class="explorer-results-header">
        <h3>{selectedSkillName()} Games</h3>
        {props.selectedSkillId && (
          <button type="button" class="btn btn-tertiary" onClick={props.onClearSkill}>
            Clear filter
          </button>
        )}
      </div>

      <GamesGrid
        games={props.games}
        skills={props.skills}
        onViewDetails={props.onViewDetails}
        emptyMessage="No games currently mapped to this skill."
      />
    </div>
  );
};

export default SkillExplorer;
