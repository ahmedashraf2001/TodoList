import * as React from 'react';
import Button from '@mui/material/Button';
import Snackbar, { SnackbarCloseReason } from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';

export default function CustomizedSnackbars({openvalue,snackbarText}) {
  const [open, setOpen] = React.useState(false);
  const handleClick = () => {
    setOpen(true);
  };


  return (
    <div>
      <Snackbar open={openvalue} autoHideDuration={6000} >
        <Alert
          severity="success"
          variant="filled"
          sx={{ width: '100%' }}
        >
          {snackbarText}
        </Alert>
      </Snackbar>
    </div>
  );
}