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
      <div class="card-header">
        <h3>{props.game.title}</h3>
        <p>{props.game.shortDescription}</p>
      </div>
      <dl class="meta-grid">
        <div>
          <dt>Engine / Tools</dt>
          <dd>{props.game.engineTools.join(', ')}</dd>
        </div>
        <div>
          <dt>Platform</dt>
          <dd>{props.game.platform}</dd>
        </div>
        <div>
          <dt>Role</dt>
          <dd>{props.game.role}</dd>
        </div>
      </dl>
      <div class="tag-list" aria-label="Related skills">
        <For each={props.game.skillIds}>
          {(skillId) => <span class="pill">{getSkillName(skillId)}</span>}
        </For>
      </div>
      <button type="button" class="btn btn-secondary" onClick={() => props.onViewDetails(props.game.id)}>
        View details
      </button>
    </article>
  );
};

export default GameCard;
