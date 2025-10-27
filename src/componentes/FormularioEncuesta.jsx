import React, { useState } from 'react';
import {
  Box,
  TextField,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Select,
  MenuItem,
  InputLabel,
  Rating,
  Checkbox,
  Button,
  Divider,
  Typography,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle
} from '@mui/material';

// Estado inicial para limpiar el formulario
const initialData = {
  nombre: '',
  apellidos: '',
  edad: '',
  genero: '',
  lenguaje: '',
  puntuacion: null,
  terminos: false
};

function FormularioEncuesta() {
  
  // 'data' guardará todos los valores del formulario
  const [data, setData] = useState(initialData);
  
  // 'openDialog' controlará si el diálogo se muestra o no
  const [openDialog, setOpenDialog] = useState(false);

  // --- MANEJADORES DE EVENTOS (Versión Simple) ---

  // 1. Manejador para los campos de texto, el radio y el select
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setData({
      ...data,
      [name]: value 
    });
  };

  // 2. Manejador específico para el Checkbox
  const handleCheckboxChange = (event) => {
    setData({
      ...data,
      terminos: event.target.checked 
    });
  };

  // 3. Manejador específico para el Rating
  const handleRatingChange = (event, newValue) => {
    setData({
      ...data,
      puntuacion: newValue
    });
  };

  // 4. Manejador para el botón LIMPIAR
  const handleReset = () => {
    setData(initialData); 
  };

  // 5. Manejador para el botón ENVIAR
  const handleSubmit = (event) => {
    event.preventDefault(); 
    console.log(data); // Muestra los datos en la consola
    setOpenDialog(true); // Abre el diálogo
  };

  // 6. Manejador para CERRAR el diálogo
  const handleDialogClose = () => {
    setOpenDialog(false); 
  };

  // --- ESTRUCTURA DEL FORMULARIO (JSX) ---

  return (
    // 'Box' actúa como el contenedor principal.
    // 'sx={{ mt: 4 }}' significa 'margin-top: 4' que es para poner un poco de espacio arriba
    <Box sx={{ mt: 4, mb: 4 }}>
      
      <Typography variant="h4" component="h1" gutterBottom align="center">
        Encuesta de Programación
      </Typography>

      {/* 'Box' con 'component="form"' actúa como una etiqueta <form> */}
      <Box component="form" onSubmit={handleSubmit} noValidate>
        
        {/* Ponemos cada campo uno debajo del otro.
          'fullWidth' hace que ocupe el 100% del ancho.
          'sx={{ mt: 3 }}' añade un margen superior a cada elemento para separarlos.
        */}

        <TextField
          name="nombre"
          label="Nombre"
          value={data.nombre}
          onChange={handleInputChange}
          required // Campo requerido
          fullWidth
          sx={{ mt: 3 }} 
        />

        <TextField
          name="apellidos"
          label="Apellidos"
          value={data.apellidos}
          onChange={handleInputChange}
          required // Campo requerido
          fullWidth
          sx={{ mt: 3 }}
        />

        <TextField
          name="edad"
          label="Edad"
          type="number" // Campo de tipo número
          value={data.edad}
          onChange={handleInputChange}
          required // Campo requerido
          fullWidth
          sx={{ mt: 3 }}
        />

        {/* 'FormControl' agrupa los botones de radio */}
        <FormControl component="fieldset" required sx={{ mt: 3 }}>
          <FormLabel component="legend">Género</FormLabel>
          <RadioGroup
            row
            name="genero"
            value={data.genero}
            onChange={handleInputChange}
          >
            <FormControlLabel value="femenino" control={<Radio />} label="Femenino" />
            <FormControlLabel value="masculino" control={<Radio />} label="Masculino" />
            <FormControlLabel value="otro" control={<Radio />} label="Otro" />
          </RadioGroup>
        </FormControl>

        {/* 'FormControl' para el Select (lista desplegable) */}
        <FormControl fullWidth required sx={{ mt: 3 }}>
          <InputLabel id="lenguaje-select-label">Lenguaje de programación favorito</InputLabel>
          <Select
            labelId="lenguaje-select-label"
            name="lenguaje"
            value={data.lenguaje}
            label="Lenguaje de programación favorito"
            onChange={handleInputChange}
          >
            <MenuItem value="javascript">JavaScript</MenuItem>
            <MenuItem value="java">Java</MenuItem>
            <MenuItem value="python">Python</MenuItem>
          </Select>
        </FormControl>

        <Box sx={{ mt: 3 }}>
          <Typography component="legend">Puntua esta encuesta</Typography>
          <Rating
            name="puntuacion"
            value={Number(data.puntuacion)}
            onChange={handleRatingChange}
          />
        </Box>
        
        <Divider sx={{ mt: 3 }} /> {/* Linea  */}

        <FormControlLabel
          control={
            <Checkbox
              name="terminos"
              checked={data.terminos}
              onChange={handleCheckboxChange}
            />
          }
          label="He leído los términos y condiciones"
          sx={{ mt: 2 }}
        />

        {/* Contenedor para los botones */}
        <Box sx={{ mt: 3 }}>
          <Button
            type="submit" // Boton de envio
            variant="contained"
            fullWidth
            disabled={!data.terminos} // no funciona si 'terminos' es false
          >
            ENVIAR
          </Button>

          <Button
            type="button" // Boton normal
            variant="outlined"
            fullWidth
            onClick={handleReset}
            sx={{ mt: 2 }} // Margen para separarlo del boton de enviar
          >
            LIMPIAR
          </Button>
        </Box>

      </Box>

      {/*Dialogo Modal*/}
      {/* Este es el dialogo modal  */}
      <Dialog
        open={openDialog}
        onClose={handleDialogClose}
      >
        <DialogTitle>
          {"Confirmación"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            ¿Estas seguro de mandar la encuesta?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          {/* Ambos botones cierran el dialogo */}
          <Button onClick={handleDialogClose}>No</Button>
          <Button onClick={handleDialogClose} autoFocus>
            Sí
          </Button>
        </DialogActions>
      </Dialog>
      
    </Box>
  );
}

export default FormularioEncuesta;