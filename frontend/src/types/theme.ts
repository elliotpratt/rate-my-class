import { createTheme } from '@mui/material/styles';
import { PaletteColorOptions } from '@mui/material';

declare module '@mui/material/styles' {
  interface Palette {
    custom: Palette['primary'];
  }

  interface PaletteOptions {
    custom?: PaletteColorOptions;
  }
}

declare module '@mui/material/Slider' {
  interface SliderPropsColorOverrides {
    custom: true;
  }
}

export const theme = createTheme({
  palette: {
    custom: {
      main: '#2563eb',
      light: '#2563eb',
      dark: '#2563eb',
      contrastText: '#000000',
    },
  },
});