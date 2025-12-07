import type { Meta, StoryObj } from '@storybook/angular';
import { Colors } from '../../app/shared/theme/colors/colors';

const meta: Meta<Colors> = {
  title: 'Theme/Colors',
  component: Colors,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
};

export default meta;
type Story = StoryObj<Colors>;

export const Default: Story = {
  render: (args) => ({
    props: args,
  }),
};

export const ColorPalette: Story = {
  render: (args) => ({
    props: args,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Displays the complete color palette defined in the theme colors.json file.',
      },
    },
  },
};
