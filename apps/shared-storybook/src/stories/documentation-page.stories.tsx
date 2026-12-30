import { Button, Container, Grid, Heading, Link, Stack, Text } from '@boktor-apps/shared/ui-new/primitives';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ArrowRight } from 'lucide-react';
import { expect } from 'storybook/test';

const CURRENT_PAGE = 'Installation';
const PAGES = ['Introduction', CURRENT_PAGE, 'Themes', 'Accessibility'] as const;

const Sidebar = () => (
  <Stack render={<nav aria-labelledby="pages-title" />}>
    <Heading level={2} size="body" id="pages-title">
      Start here
    </Heading>
    <Stack render={<ul />}>
      {PAGES.map((page) => (
        <li key={page}>
          <Link
            isStandalone
            href={`#${page.toLowerCase()}`}
            aria-current={page === CURRENT_PAGE ? 'page' : undefined}
            className="text-muted no-underline hover:underline aria-[current=page]:font-prominent aria-[current=page]:text-default aria-[current=page]:underline"
          >
            {page}
          </Link>
        </li>
      ))}
    </Stack>
  </Stack>
);

const Document = () => (
  <Stack gap="section" render={<article />}>
    <Stack gap="surface">
      <Heading level={1} size="title">
        Installation
      </Heading>
      <Text tone="muted" width="reading">
        Add the design system to an app in two steps. You need an app that uses Tailwind CSS.
      </Text>
    </Stack>
    <Stack gap="surface">
      <Heading level={2}>Import the styles</Heading>
      <Text width="reading">
        The styles contain the tokens and the default theme. Import them one time, in the CSS file of the app. To change a color or a
        font, read <Link href="#themes">how to make a theme</Link>.
      </Text>
    </Stack>
    <Stack gap="surface" className="items-start">
      <Heading level={2}>Use an element</Heading>
      <Text width="reading">Each element works with a keyboard, with a screen reader and on a small phone.</Text>
      <Button>
        Copy the example
        <ArrowRight aria-hidden />
      </Button>
    </Stack>
  </Stack>
);

const DocumentationPage = () => (
  <Container render={<main />} className="py-section">
    <Grid className="grid-cols-1 gap-section @3xl:grid-cols-[12rem_minmax(0,1fr)]">
      <Sidebar />
      <Document />
    </Grid>
  </Container>
);

const meta = {
  title: 'Examples/Documentation page',
  component: DocumentationPage,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof DocumentationPage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const CurrentScreen: Story = {};

export const OneColumnOnAPhone: Story = {
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas }) => {
    const sidebar = canvas.getByRole('navigation', { name: 'Start here' }).getBoundingClientRect();
    const document = canvas.getByRole('article').getBoundingClientRect();
    await expect(document.top).toBeGreaterThanOrEqual(sidebar.bottom);
    await expect(document.left).toBe(sidebar.left);
  },
};

export const SidebarOnALargeScreen: Story = {
  decorators: [
    (Story) => (
      <div className="overflow-hidden">
        <div className="w-5xl">
          <Story />
        </div>
      </div>
    ),
  ],
  play: async ({ canvas }) => {
    const sidebar = canvas.getByRole('navigation', { name: 'Start here' }).getBoundingClientRect();
    const document = canvas.getByRole('article').getBoundingClientRect();
    await expect(document.left).toBeGreaterThan(sidebar.right);
    await expect(document.top).toBe(sidebar.top);
  },
};
