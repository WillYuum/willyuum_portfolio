import { createMemo, createSignal, Match, onCleanup, onMount, Show, Switch, type Component } from 'solid-js';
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
  const [route, setRoute] = createSignal(window.location.hash || '#/');

  onMount(() => {
    const updateRoute = () => setRoute(window.location.hash || '#/');
    window.addEventListener('hashchange', updateRoute);
    onCleanup(() => window.removeEventListener('hashchange', updateRoute));
  });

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

  const gameProjectId = createMemo(() => route().match(/^#\/games\/([^/?#]+)$/)?.[1] ?? null);
  const gameProject = createMemo(() => portfolioData.games.find((game) => game.id === gameProjectId()));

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
      <Switch
        fallback={
          <main class="layout">
            <h1>Page not found</h1>
            <a class="inline-link" href="#/">Back to home</a>
          </main>
        }
      >
        <Match when={route() === '#/'}>
          <Hero profile={portfolioData.profile}>
            <a class="btn btn-primary" href="#/development">Development</a>
            <a class="btn btn-secondary" href="#/games">Games</a>
          </Hero>
        </Match>

        <Match when={route() === '#/games'}>
          <main class="layout games-page">
            <nav class="page-nav" aria-label="Page navigation">
              <a class="inline-link" href="#/">Back to home</a>
            </nav>
            <header class="games-page-header">
              <p class="eyebrow">Selected work</p>
              <h1>Games</h1>
              <p>Experiments, prototypes, and games built across different worlds and systems.</p>
            </header>
            <GamesGrid
              games={portfolioData.games}
              skills={portfolioData.skills}
              onViewDetails={handleViewDetails}
              linkToProjects
            />
          </main>
        </Match>

        <Match when={gameProjectId()}>
          <Show
            when={gameProject()}
            fallback={
              <main class="layout">
                <h1>Page not found</h1>
                <a class="inline-link" href="#/games">Back to games</a>
              </main>
            }
          >
            <nav class="layout page-nav project-page-nav" aria-label="Page navigation">
              <a class="inline-link" href="#/games">Back to games</a>
              <a class="inline-link" href="#/">Home</a>
            </nav>
            <main class="layout game-project-page" aria-label="Game project"></main>
          </Show>
        </Match>

        <Match when={route() === '#/development'}>
          <nav class="layout page-nav">
            <a class="inline-link" href="#/">Back to home</a>
          </nav>
          <Hero profile={portfolioData.profile}>
            <button type="button" class="btn btn-primary" onClick={() => scrollToSection(skillsSection)}>
              Explore Skills
            </button>
            <button type="button" class="btn btn-secondary" onClick={() => scrollToSection(gamesSection)}>
              View Games
            </button>
          </Hero>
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
        </Match>
      </Switch>
    </div>
  );
};

export default App;
