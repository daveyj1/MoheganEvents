export const colors = {
  pink: 'rgb(149, 82, 152)',
  lightPink: 'rgb(129, 72, 132)',
  brightPink: 'rgb(227, 140, 223)',
  purple: 'rgb(52, 36, 65)',
  white: 'rgb(252, 252, 252)',
  gray: 'rgb(33, 33, 33)',
  lightGray: 'rgb(183, 176, 173)',
  background: 'rgb(240, 236, 229)',
  pinkBackground: 'rgb(221, 207, 226)',
};

export const text = {
  body: {
    fontSize: 16,
    fontWeight: 'medium',
    color: colors.purple,
  },
  header: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.purple,
  },
} as const;
