import React, { useState, useEffect } from "react";
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import CircularProgress from '@mui/material/CircularProgress';

interface AsynchProfProps {
  handleChange: (event: React.SyntheticEvent<Element, Event>, value: null) => void;
}

export default function Asynch_Prof({ handleChange }: AsynchProfProps) {
  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState<readonly []>([]);
  const [loading, setLoading] = useState(false);
  const [profs, setProfs] = useState<[]>([]);

  const handleOpen = () => {
    setOpen(true);
    (async () => {
      setLoading(false);
      setOptions([...profs]);
    })();
  };

  const handleClose = () => {
    setOpen(false);
    setOptions([]);
  };

  useEffect(() => {
      fetch('http://localhost:4000/api/form/professors')
        .then((res) => {
          if (!res.ok) {
            throw new Error('Network not responding');
          }
          return res.json();
        })
        .then((data) => {
          // Map backend rows to ClassItem; backend provides fields like subject_course and course_title.
          const professors = (data.profs || []);
          setProfs(professors);
        })
        .catch((err) => {
          console.error('Fetch error:', err);
        });
    }, []);

  return (
    <Autocomplete
      sx={{ width: 300 }}
      open={open}
      onOpen={handleOpen}
      onClose={handleClose}
      onChange={handleChange}
      isOptionEqualToValue={(option, value) => option === value}
      getOptionLabel={(option) => option}
      options={options}
      loading={loading}
      renderInput={(params) => (
        <TextField
          {...params}
          label="professor name"
          slotProps={{
            input: {
              ...params.InputProps,
              endAdornment: (
                <React.Fragment>
                  {loading ? <CircularProgress color="inherit" size={20} /> : null}
                  {params.InputProps.endAdornment}
                </React.Fragment>
              ),
            },
          }}
        />
      )}
    />
  );
}