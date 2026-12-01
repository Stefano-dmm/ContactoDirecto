import { TextStyle } from 'react-native';
import { colors } from './colors';

export const typography = {
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.charcoal,
    letterSpacing: -0.3,
  } satisfies TextStyle,
  subtitle: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.muted,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  } satisfies TextStyle,
  body: {
    fontSize: 16,
    fontWeight: '400',
    color: colors.charcoal,
    lineHeight: 22,
  } satisfies TextStyle,
  caption: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.muted,
  } satisfies TextStyle,
  action: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.white,
    letterSpacing: 0.4,
  } satisfies TextStyle,
  nav: {
    fontSize: 12,
    fontWeight: '600',
  } satisfies TextStyle,
} as const;
