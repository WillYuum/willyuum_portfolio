import { For } from 'solid-js';
import type { Component } from 'solid-js';
import type { ContactLink } from '../types/portfolio';

type ContactProps = {
  email: string;
  links: ContactLink[];
};

const Contact: Component<ContactProps> = (props) => {
  return (
    <section class="section card" id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title">Contact</h2>
      <p>If you want to discuss gameplay systems, tools, or collaboration, feel free to reach out.</p>
      <p>
        Email:{' '}
        <a href={`mailto:${props.email}`} class="inline-link">
          {props.email}
        </a>
      </p>
      <div class="contact-links" aria-label="Social links">
        <For each={props.links}>
          {(link) => (
            <a class="btn btn-secondary" href={link.href} target="_blank" rel="noreferrer">
              {link.label}
            </a>
          )}
        </For>
      </div>
    </section>
  );
};

export default Contact;
