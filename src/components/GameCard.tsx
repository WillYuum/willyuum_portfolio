import { For } from 'solid-js';
import type { Component } from 'solid-js';
import type { Game, Skill } from '../types/portfolio';

type GameCardProps = {
  game: Game;
  skills: Skill[];
  onViewDetails: (gameId: string) => void;
};

const GameCard: Component<GameCardProps> = (props) => {
  const getSkillName = (skillId: string) => {
    const skill = props.skills.find((entry) => entry.id === skillId);
    return skill?.name ?? skillId;
  };

  return (
    <article class="card game-card">
      <div class="card-header game-card-header">
        <h3>{props.game.title}</h3>
        <p>{props.game.shortDescription}</p>
      </div>
      <dl class="meta-grid game-card-meta">
        <div class="meta-item">
          <dt>Engine / Tools</dt>
          <dd>{props.game.engineTools.join(', ')}</dd>
        </div>
        <div class="meta-item">
          <dt>Platform</dt>
          <dd>{props.game.platform}</dd>
        </div>
        <div class="meta-item">
          <dt>Role</dt>
          <dd>{props.game.role}</dd>
        </div>
      </dl>
      <div class="game-card-skills">
        <span class="tag-list-label">Key skills</span>
        <div class="tag-list" aria-label="Related skills">
          <For each={props.game.skillIds}>
            {(skillId) => <span class="pill">{getSkillName(skillId)}</span>}
          </For>
        </div>
      </div>
      <button
        type="button"
        class="btn btn-secondary game-card-cta"
        onClick={() => props.onViewDetails(props.game.id)}
      >
        View details
      </button>
    </article>
  );
};

export default GameCard;
