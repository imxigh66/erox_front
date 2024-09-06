import React from 'react';
import { Box, Typography } from '@mui/material';
import './delivery.css'; // Подключаем стили

const Delivery = () => {
  return (
    <Box className="delivery-container">
      <Typography variant="h4" className="delivery-title">
        Livrare
      </Typography>
      <Typography variant="body1" className="delivery-text">
        Oferim livrare rapidă și convenabilă în toată Moldova.
      </Typography>
      <Typography variant="h6" className="delivery-subtitle">
        Metode de livrare:
      </Typography>
      <Typography variant="body1" className="delivery-text">
        Livrarea este efectuată prin <strong>NOVAPOSTA</strong> sau direct de curier la domiciliu.
      </Typography>
      <Typography variant="h6" className="delivery-subtitle">
        Costul livrării:
      </Typography>
      <Typography variant="body1" className="delivery-text">
        Livrarea în toată Moldova este <strong>gratuită</strong>.
      </Typography>
      <Typography variant="h6" className="delivery-subtitle">
        Plată:
      </Typography>
      <Typography variant="body1" className="delivery-text">
        Puteți plăti produsul <strong>în numerar</strong> sau <strong>cu cardul</strong> la livrarea de către curier.
      </Typography>

      {/* Secțiunea cu garanții și retururi */}
      <Typography variant="h4" className="delivery-title">
        Garanție 
      </Typography>
      <Typography variant="body1" className="delivery-text">
        Din momentul în care ai primit încălțămintea, beneficiezi de o garanție în termen de 30 de zile. Astfel, poți fi sigur(ă) că ai primit un produs nou și calitativ.
      </Typography>
      <Typography variant="body1" className="delivery-text">
        1. Garanția este valabilă în cazul în care vei respecta următoarele reguli de întreținere a încălțămintei:
      </Typography>
      <ul className="delivery-list">
        <li>Păstrează încălțămintea în locuri ferite de umiditate și raze solare.</li>
        <li>Minimalizează contactul încălțămintei cu apa, praful și noroiul.</li>
        <li>Încălțămintea trebuie curățată după fiecare purtare.</li>
        <li>Nu spăla încălțămintea în mașina de spălat.</li>
      </ul>
      <Typography variant="body1" className="delivery-text">
        2. Garanția este valabilă în cazul în care sunt depistate deficiențe ale produselor comercializate.
      </Typography>
    </Box>
  );
};

export default Delivery;
