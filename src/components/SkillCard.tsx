import type { Component } from 'solid-js';
import type { Skill } from '../types/portfolio';

type SkillCardProps = {
  skill: Skill;
  gameCount: number;
  selected: boolean;
  onSelect: (skillId: string) => void;
};

const SkillCard: Component<SkillCardProps> = (props) => {
  return (
    <button
      type="button"
      class={`skill-card ${props.selected ? 'selected' : ''}`}
      onClick={() => props.onSelect(props.skill.id)}
      aria-pressed={props.selected}
    >
      <h3>{props.skill.name}</h3>
      <p>{props.skill.summary}</p>
      <span class="pill">{props.gameCount} games</span>
    </button>
  );
};

export default SkillCard;
