import {
  createMuiTheme,
  responsiveFontSizes
} from '@material-ui/core/styles';

export default responsiveFontSizes(createMuiTheme({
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
        light: '#B3E5FC',
        main: '#03A9F4',
        dark: '#0288D1',
        contrastText: '#fff',
      },
      secondary: {
        light: '#ffc400',
        main: '#FAFAFA',
        dark: '#b28900',
        contrastText: '#000',
      },
    },
    overrides: {
      MuiInput: {
        input: {
          fontSize: 20  
        }
      },
      MuiMobileStepper:{
        dot:{
          width: 13,
          height: 13,
          margin: '0 7px'
        }
      }
    }
  }));