import { createMuiTheme } from '@material-ui/core/styles';

export default createMuiTheme({
    typography: {
      // Use the system font instead of the default Roboto font.
      fontFamily: [
        'Neue Montreal',
        '-apple-system',
        'BlinkMacSystemFont',
        '"Segoe UI"',
        'Roboto',
        '"Helvetica Neue"',
        'Arial',
        'sans-serif',
        '"Apple Color Emoji"',
        '"Segoe UI Emoji"',
        '"Segoe UI Symbol"',
      ].join(','),
      useNextVariants: true
    },
    palette: {
      primary: {
        light: '#637bfe',
        main: '#367BF0',
        dark: '#2a3eb1',
        contrastText: '#fff',
      },
      secondary: {
        light: '#ffc400',
        main: '#ffcf33',
        dark: '#b28900',
        contrastText: '#000',
      },
    },
  });