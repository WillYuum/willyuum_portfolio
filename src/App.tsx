import { createMemo, createSignal, type Component } from 'solid-js';
import About from './components/About';
import Contact from './components/Contact';
import GameDetails from './components/GameDetails';
import GamesGrid from './components/GamesGrid';
import Hero from './components/Hero';
import SkillExplorer from './components/SkillExplorer';
import { portfolioData } from './data/portfolioData';

const App: Component = () => {
  const [selectedSkillId, setSelectedSkillId] = createSignal<string | null>(null);
  const [selectedGameId, setSelectedGameId] = createSignal<string | null>(null);

  const filteredGames = createMemo(() => {
    const skillId = selectedSkillId();
    if (!skillId) {
      return portfolioData.games;
    }
    return portfolioData.games.filter((game) => game.skillIds.includes(skillId));
  });

  const selectedGame = createMemo(() => {
    const gameId = selectedGameId();
    if (!gameId) {
      return null;
    }
    return portfolioData.games.find((game) => game.id === gameId) ?? null;
  });

  let skillsSection: HTMLElement | undefined;
  let gamesSection: HTMLElement | undefined;
  let detailsSection: HTMLElement | undefined;

  const scrollToSection = (section?: HTMLElement) => {
    section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSkillSelect = (skillId: string) => {
    setSelectedSkillId((current) => (current === skillId ? null : skillId));
    setSelectedGameId(null);
  };

  const handleViewDetails = (gameId: string) => {
    setSelectedGameId(gameId);
    scrollToSection(detailsSection);
  };

  return (
    <div class="app-shell">
      <Hero
        profile={portfolioData.profile}
        onExploreSkills={() => scrollToSection(skillsSection)}
        onViewGames={() => scrollToSection(gamesSection)}
      />

      <main class="layout">
        <section class="section" id="skills" ref={(el) => (skillsSection = el)}>
          <SkillExplorer
            skills={portfolioData.skills}
            games={filteredGames()}
            selectedSkillId={selectedSkillId()}
            onSelectSkill={handleSkillSelect}
            onClearSkill={() => setSelectedSkillId(null)}
            onViewDetails={handleViewDetails}
          />
        </section>

        <section class="section" id="games" ref={(el) => (gamesSection = el)}>
          <div class="section-heading">
            <h2>Game Projects</h2>
            <p>
              Browse all projects. Select any game to see exactly what I built and which systems I owned.
            </p>
          </div>
          <GamesGrid
            games={portfolioData.games}
            skills={portfolioData.skills}
            onViewDetails={handleViewDetails}
          />
        </section>

        {selectedGame() && (
          <section class="section" id="game-details" ref={(el) => (detailsSection = el)}>
            <GameDetails
              game={selectedGame()!}
              skills={portfolioData.skills}
              onClose={() => {
                setSelectedGameId(null);
                scrollToSection(gamesSection);
              }}
            />
          </section>
        )}

        <About text={portfolioData.aboutText} />
        <Contact email={portfolioData.email} links={portfolioData.contactLinks} />
      </main>
    </div>
  );
};

export default App;
