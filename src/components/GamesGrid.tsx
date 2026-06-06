import { For } from 'solid-js';
import type { Component } from 'solid-js';
import type { Game, Skill } from '../types/portfolio';
import GameCard from './GameCard';

type GamesGridProps = {
  games: Game[];
  skills: Skill[];
  onViewDetails: (gameId: string) => void;
  emptyMessage?: string;
};

const GamesGrid: Component<GamesGridProps> = (props) => {
  return (
    <div class="games-grid-wrapper">
      <For each={props.games}>
        {(game) => <GameCard game={game} skills={props.skills} onViewDetails={props.onViewDetails} />}
      </For>
      {props.games.length === 0 && <p class="empty-state">{props.emptyMessage ?? 'No games found.'}</p>}
    </div>
  );
};

export default GamesGrid;
