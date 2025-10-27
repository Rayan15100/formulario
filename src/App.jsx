import React from 'react';
import FormularioEncuesta from './componentes/FormularioEncuesta.jsx'; 
import { Container, createTheme, ThemeProvider, CssBaseline } from '@mui/material';

// 1. Creamos un tema simple para cambiar el fondo
const theme = createTheme({
  palette: {
    background: {
      default: '#f4f6f8' // Este es el color de fondo 
    },
  },
});

function App() {
  return (
    // 2. Aplicamos el tema y el CssBaseline
    <ThemeProvider theme={theme}>
      <CssBaseline /> 
      {/* Container centra el formulario y 'md' le da un ancho mediano */}
      <Container maxWidth="md"> 
        <FormularioEncuesta />
      </Container>
    </ThemeProvider>
  );
}

export default App;