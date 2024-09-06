import React from 'react';
import { Box, Typography, List, ListItem } from '@mui/material';
import './garanty.css'; // Подключаем стили

const Garanty = () => {
  return (
    <Box className="garanty-container">
      <Typography variant="h4" className="garanty-title">
        Politica de retur
      </Typography>
      <Typography variant="body1" className="garanty-text">
        Pentru a returna sau a schimba un produs, aveți la dispoziție 14 zile de la data livrării 
        (Conform legii Nr. 105, din 13.03.2003 privind protecţia consumatorilor).
      </Typography>
      <Typography variant="h6" className="garanty-subtitle">
        Condițiile pentru returnarea produsului:
      </Typography>
      {/* Используем List и ListItem вместо <ul> и <li> */}
      <List className="garanty-list">
        <ListItem>să nu fie purtat;</ListItem>
        <ListItem>să nu conţină defecte şi lovituri mecanice;</ListItem>
        <ListItem>să fie în ambalaj original;</ListItem>
        <ListItem>starea produsului să permită o nouă comercializare.</ListItem>
      </List>
      <Typography variant="body1" className="garanty-text">
        Este obligatorie prezenţa facturii însoțită de certificatul de garanție.
      </Typography>
      <Typography variant="body1" className="garanty-text">
        Dacă doriți schimbarea mărimii/culorii produsului comandat, sau înlocuirea produsului cu un alt produs, trimiteți produsul/produsele pe care doriți să le schimbați prin curier, la adresa de returnare, împreună cu documentele specificate mai sus, după ce în prealabil ați notificat acest lucru pe mail. 
        Returnarea produsului solicitat la schimb se face prin curier la adresa specificată în formularul de retur.
      </Typography>
    </Box>
  );
};

export default Garanty;
