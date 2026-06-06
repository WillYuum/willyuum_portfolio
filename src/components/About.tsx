import type { Component } from 'solid-js';

type AboutProps = {
  text: string;
};

const About: Component<AboutProps> = (props) => {
  return (
    <section class="section card" id="about" aria-labelledby="about-title">
      <h2 id="about-title">About</h2>
      <p>{props.text}</p>
    </section>
  );
};

export default About;
