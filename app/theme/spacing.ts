

import {Dimensions} from 'react-native';
import { palette } from './palette';

const {width, height} = Dimensions.get('window');

export const spacing = [
  0, 4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60, 64,
];


export const spacing2 = {
  s: 8,
  m: 18,
  l: 24,
  xl: 40,
};

export const sizes = {
  width,
  height,
  title: 32,
  h2: 24,
  h3: 18,
  body: 14,
  radius: 16,
};


export const shadow = {
  light: {
    shadowColor: palette.black,
    shadowRadius: 4,
    shadowOpacity: 0.1,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },
}