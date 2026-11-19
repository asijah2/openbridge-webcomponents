import type {Meta, StoryObj} from '@storybook/web-components-vite';
import './sea-test-one-zone';

const meta = {
  title: 'INSTRUMENT/SeaTest/OneZone',
  component: 'ob-sea-test-one-zone',
  tags: ['beta'],

  argTypes: {
    vesselType: {
      control: {type: 'range', min: 0, max: 3},
    },

    distance: {
      control: {type: 'range', min: 0, max: 100},
    },

    gpsDistance: {
      control: {type: 'range', min: 0, max: 100},
    },

    stwDistance: {
      control: {type: 'range', min: 0, max: 100},
    },

    currentZoneStatus: {
      options: [0, 1, 2, 3, 4],
      control: {type: 'inline-radio'},
    },

    legActive: {
      options: [0, 1],
      control: {type: 'inline-radio'},
    },

    tickOne: {
      options: [0, 1, 2, 3, 4],
      control: {type: 'inline-radio'},
    },

    tickTwo: {
      options: [0, 1, 2, 3, 4],
      control: {type: 'inline-radio'},
    },
  },
} satisfies Meta;

export default meta;

type Story = StoryObj;

export const Default: Story = {
  args: {
    vesselType: 0,
    distance: 0,
    gpsDistance: 0,
    stwDistance: 0,
    errorRate: 0,
    currentZoneStatus: 0,
    legActive: 0,
    tickOne: 0,
    tickTwo: 0,
    speed: '12.5',
    zoneDistance: '1.5',
    completedCalibration: false,
  },
};
