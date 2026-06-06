import type { Component } from 'solid-js';
import type { Profile } from '../types/portfolio';
import profileImageUrl from '../assets/WillYum-Square.jpeg';

type HeroProps = {
  profile: Profile;
  onExploreSkills: () => void;
  onViewGames: () => void;
};

const Hero: Component<HeroProps> = (props) => {
  const [primaryName, ...secondaryParts] = props.profile.name.split(' ');
  const secondaryName = secondaryParts.join(' ');

  return (
    <header class="hero" aria-labelledby="hero-title">
      <div class="hero-content">
        <p class="eyebrow">Game Portfolio</p>
        <h1 id="hero-title" class="hero-name">
          <span class="hero-name-main">{primaryName}</span>
          {secondaryName && <span class="hero-name-sub">{secondaryName}</span>}
        </h1>
        <p class="hero-title">{props.profile.title}</p>
        <p class="hero-intro">{props.profile.intro}</p>
        <div class="hero-actions">
          <button type="button" class="btn btn-primary" onClick={props.onExploreSkills}>
            Explore Skills
          </button>
          <button type="button" class="btn btn-secondary" onClick={props.onViewGames}>
            View Games
          </button>
        </div>
      </div>
      <div class="hero-media" aria-hidden="true">
        <img src={profileImageUrl} alt="" />
      </div>
    </header>
  );
};

export default Hero;
