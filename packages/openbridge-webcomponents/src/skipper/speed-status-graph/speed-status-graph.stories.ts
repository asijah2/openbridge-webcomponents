import './speed-status-graph';

const meta = {
  title: 'INSTRUMENT/SpeedStatusGraph',
  component: 'ob-speed-status-graph',
  tags: ['beta'],

  argTypes: {
    maxSpeed: {
      control: {type: 'range', min: -5, max: 100},
    },

    gpsSpeed: {
      control: {type: 'range', min: -1.0, max: 25.0},
    },

    measuredSpeed: {
      control: {type: 'range', min: -1, max: 25},
    },

    calibratedSpeed: {
      control: {type: 'range', min: -1, max: 25},
    },

    selectedPoint: {
      control: {type: 'range', min: 0, max: 5},
    },
  },
} satisfies Meta;

export default meta;

type Story = StoryObj;

export const Default: Story = {
  args: {
    xLabel: 'Measured Speed',
    yLabel: 'Calibrated Speed',
    maxSpeed: 25,
    gpsSpeed: -1,
    measuredSpeed: -1,
    calibratedSpeed: -1,
    selectedPoint: 0,
  },
};
