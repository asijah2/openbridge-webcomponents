import type {Meta, StoryObj} from '@storybook/web-components-vite';
import './sea-test-two-zones';

const meta = {
  title: 'INSTRUMENT/SeaTest/TwoZones',
  component: 'ob-sea-test-two-zones',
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

    zoneActive: {
      options: [0, 1],
      control: {type: 'inline-radio'},
    },

    legActive: {
      options: [0, 1],
      control: {type: 'inline-radio'},
    },

    currentZoneStatus: {
      options: [0, 1, 2, 3, 4],
      control: {type: 'inline-radio'},
    },

    tickOneZone1: {
      options: [0, 1, 2, 3, 4],
      control: {type: 'inline-radio'},
    },

    tickTwoZone1: {
      options: [0, 1, 2, 3, 4],
      control: {type: 'inline-radio'},
    },

    tickOneZone2: {
      options: [0, 1, 2, 3, 4],
      control: {type: 'inline-radio'},
    },

    tickTwoZone2: {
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
    zoneActive: 0,
    legActive: 0,
    currentZoneStatus: 0,

    distance: 0,
    gpsDistance: 0,
    stwDistance: 0,

    errorRate: 0,

    speedZone1: '12.5',
    distanceForZoneOne: '1.5',
    tickOneZone1: 0,
    tickTwoZone1: 0,

    speedZone2: '15.0',
    distanceForZoneTwo: '1.5',
    tickOneZone2: 0,
    tickTwoZone2: 0,

    completedCalibration: false,
  },
};
