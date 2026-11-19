import type {Meta, StoryObj} from '@storybook/web-components-vite';
import './temperature-graph';

const meta = {
  title: 'INSTRUMENT/TemperatureGraph',
  component: 'ob-temperature-graph',
  tags: ['beta'],

  argTypes: {
    numberOfZones: {
      control: {type: 'range', min: 1, max: 25},
    },

    maxTemperature: {
      control: {type: 'range', min: 0, max: 50},
    },

    maxTimeLabel: {
      control: {type: 'range', min: 1, max: 25},
    },

    maxTime: {
      control: {type: 'range', min: 0, max: 360},
    },
  },
} satisfies Meta;

export default meta;

type Story = StoryObj;

export const Default: Story = {
  args: {
    xLabel: 'Time (h)',
    yLabel: 'Temp (°)',
    maxTime: 100,
    maxTemperature: 50,
    numberOfZones: 5,
    maxTimeLabel: 3,
  },
};
