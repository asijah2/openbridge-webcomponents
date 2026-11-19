import type {Meta, StoryObj} from '@storybook/web-components-vite';
import './installation-angle-graph';

const meta = {
  title: 'INSTRUMENT/InstallationAngleGraph',
  tags: ['beta'],
  component: 'ob-installation-angle-graph',

  argTypes: {
    limit: {
      control: {type: 'range', min: 0, max: 25},
    },
    maxSpeed: {
      control: {type: 'range', min: 0, max: 25},
    },
    selectedZone: {
      control: {type: 'range', min: 1, max: 5},
    },
    offset: {
      control: {type: 'range', min: -25, max: 25},
    },
    gpsSpeed: {
      control: {type: 'range', min: -1.0, max: 25.0},
    },
  },
} satisfies Meta;

export default meta;

type Story = StoryObj;

export const Default: Story = {
  args: {
    limit: 10,
    maxSpeed: 12,
    offset: -3.5,
    selectedZone: 1,
    gpsSpeed: 5,
  },
};
