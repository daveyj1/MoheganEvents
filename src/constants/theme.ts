// Reusable color pallet
export const colors = {
  pink: 'rgb(149, 82, 152)',
  lightPink: 'rgb(129, 72, 132)',
  brightPink: 'rgb(227, 140, 223)',
  purple: 'rgb(52, 36, 65)',
  white: 'rgb(252, 252, 252)',
  gray: 'rgb(33, 33, 33)',
  lightGray: 'rgb(149, 143, 140)',
  background: 'rgb(240, 236, 229)',
  pinkBackground: 'rgb(221, 207, 226)',
};

// Reusable styles for different text types
export const text = {
  subText: {
    fontSize: 16,
    fontWeight: 'medium',
    color: colors.lightGray
  },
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
  header2: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.purple,
  }
} as const;
