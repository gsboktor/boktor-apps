import type { Meta, StoryObj } from '@storybook/react-vite';
import { Dialog } from '@boktor-apps/shared/ui-new/components';
import { Button, buttonStyles } from '@boktor-apps/shared/ui-new/primitives';
import { ArrowRight, Bell, Trash2 } from 'lucide-react';

const HEADING = 'font-heading font-prominent tracking-heading';

const PROJECTS = [
  { name: 'Photo library', status: 'Published', text: 'Finds a photo by its place, its date or the people in it.' },
  { name: 'Recipe book', status: 'Draft', text: 'Changes the amounts when more guests come to dinner.' },
  { name: 'Train times', status: 'Published', text: 'Shows the next three trains from the closest station.' },
] as const;

const Header = () => (
  <header className="flex flex-wrap items-center justify-between gap-3 border-b border-default pb-4">
    <span className={`text-heading ${HEADING}`}>Workshop</span>
    <nav aria-label="Main" className="flex items-center gap-inline">
      <a href="#projects" className={buttonStyles({ variant: 'ghost' })}>
        Projects
      </a>
      <Button variant="ghost" size="icon" aria-label="Messages">
        <Bell aria-hidden />
      </Button>
    </nav>
  </header>
);

const DeleteProject = ({ name }: { name: string }) => (
  <Dialog.Root>
    <Dialog.Trigger render={<Button variant="ghost" size="icon" aria-label={`Delete ${name}`} />}>
      <Trash2 aria-hidden />
    </Dialog.Trigger>
    <Dialog.Content>
      <Dialog.Title>{`Delete ${name}?`}</Dialog.Title>
      <Dialog.Description>This deletes the project and its files. You cannot undo this step.</Dialog.Description>
      <Dialog.Actions>
        <Dialog.Close>Cancel</Dialog.Close>
        <Dialog.Close render={<Button variant="danger" />}>Delete</Dialog.Close>
      </Dialog.Actions>
    </Dialog.Content>
  </Dialog.Root>
);

const ProjectCard = ({ name, status, text }: (typeof PROJECTS)[number]) => (
  <li className="flex flex-col rounded-surface border border-default bg-surface-raised p-surface">
    <span className="font-control text-xs text-accent">{status}</span>
    <h3 className={`mt-1 text-heading ${HEADING}`}>{name}</h3>
    <p className="mt-2 mb-4 text-sm text-muted">{text}</p>
    <div className="mt-auto flex items-center justify-between">
      <Button variant="secondary" size="sm">
        Open
        <ArrowRight aria-hidden />
      </Button>
      <DeleteProject name={name} />
    </div>
  </li>
);

const Gallery = () => (
  <main className="@container mx-auto max-w-5xl p-gutter">
    <Header />
    <section className="py-section">
      <h1 className={`max-w-3xl text-title ${HEADING}`}>Small tools that do one job well</h1>
      <p className="mt-5 max-w-xl text-base text-muted">
        Each tool has a clear purpose and works on every screen. Choose one, or start with an empty project.
      </p>
      <div className="mt-8 flex flex-wrap gap-inline">
        <Button size="lg">Start a project</Button>
        <Button size="lg" variant="secondary">
          Read the guide
        </Button>
        <Button size="lg" isLoading>
          Saving
        </Button>
      </div>
    </section>
    <section id="projects" aria-labelledby="projects-title">
      <h2 id="projects-title" className={`text-heading ${HEADING}`}>
        Projects
      </h2>
      <ul className="mt-4 grid gap-gutter @xl:grid-cols-2 @4xl:grid-cols-3">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.name} {...project} />
        ))}
      </ul>
    </section>
  </main>
);

const meta = { title: 'Gallery', component: Gallery, parameters: { layout: 'fullscreen' } } satisfies Meta<typeof Gallery>;

export default meta;

export const CurrentTheme: StoryObj<typeof meta> = {};
