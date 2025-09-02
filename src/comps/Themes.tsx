import { createTheme } from "@mui/material/styles"

const theme = createTheme({
  palette: {
    primary: {
      main: '#B6A08B',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#0A1F56',
      light: '#F5EBFF', 
      contrastText: '#0A1F56',
    },
  },
});

export default theme