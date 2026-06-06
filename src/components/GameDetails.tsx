import { For } from 'solid-js';
import type { Component } from 'solid-js';
import type { Game, Skill } from '../types/portfolio';

type GameDetailsProps = {
  game: Game;
  skills: Skill[];
  onClose: () => void;
};

const GameDetails: Component<GameDetailsProps> = (props) => {
  const getSkillName = (skillId: string) => {
    const foundSkill = props.skills.find((skill) => skill.id === skillId);
    return foundSkill?.name ?? skillId;
  };

  return (
    <article class="card game-details" aria-live="polite">
      <div class="details-header">
        <h2>{props.game.title}</h2>
        <button type="button" class="btn btn-secondary" onClick={props.onClose}>
          Back to games
        </button>
      </div>

      <p class="details-pitch">{props.game.pitch}</p>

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

      <div class="details-columns">
        <section>
          <h3>Responsibilities</h3>
          <ul>
            <For each={props.game.responsibilities}>{(item) => <li>{item}</li>}</For>
          </ul>
        </section>

        <section>
          <h3>Key systems built</h3>
          <ul>
            <For each={props.game.keySystems}>{(item) => <li>{item}</li>}</For>
          </ul>
        </section>
      </div>

      <section>
        <h3>Skills demonstrated</h3>
        <div class="tag-list">
          <For each={props.game.skillIds}>{(skillId) => <span class="pill">{getSkillName(skillId)}</span>}</For>
        </div>
      </section>

      <section class="media-placeholder" aria-label="Placeholder media area">
        <span>{props.game.mediaLabel}</span>
      </section>
    </article>
  );
};

export default GameDetails;
