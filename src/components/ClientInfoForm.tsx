import BusinessIcon from '@mui/icons-material/Business';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import PersonOutlineIcon from '@mui/icons-material/PersonOutlined';
import Box from '@mui/material/Box';
import Collapse from '@mui/material/Collapse';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { useState } from 'react';

import type { ClientInfo } from '../types';

interface Props {
  value: ClientInfo;
  onChange: (info: ClientInfo) => void;
}

function hasAnyField(info: ClientInfo) {
  return Object.values(info).some((v) => v.trim() !== '');
}

export default function ClientInfoForm({ value, onChange }: Props) {
  const [open, setOpen] = useState(hasAnyField(value));
  const filled = hasAnyField(value);

  const set = (key: keyof ClientInfo) => (e: React.ChangeEvent<HTMLInputElement>) =>
    onChange({ ...value, [key]: e.target.value });

  const fieldSx = {
    '& .MuiOutlinedInput-root': {
      borderRadius: '8px',
      bgcolor: 'white',
      fontSize: 13.5,
      '& fieldset': { borderColor: '#E2E8F0' },
      '&:hover fieldset': { borderColor: '#CBD5E1' },
      '&.Mui-focused fieldset': { borderColor: '#E07800', borderWidth: '1.5px' },
    },
    '& .MuiInputLabel-root': { fontSize: 13.5 },
    '& .MuiInputLabel-root.Mui-focused': { color: '#E07800' },
  };

  return (
    <Box
      sx={{
        bgcolor: 'white',
        border: '1px solid #E2E8F0',
        borderRadius: '12px',
        mb: 2.5,
        overflow: 'hidden',
        boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
      }}
    >
      {/* Header — always visible, clickable */}
      <Box
        onClick={() => setOpen((o) => !o)}
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
          px: { xs: 2, sm: 2.5 },
          py: 1.5,
          cursor: 'pointer',
          userSelect: 'none',
          '&:hover': { bgcolor: '#FAFBFC' },
          transition: 'background 0.12s',
        }}
      >
        <PersonOutlineIcon sx={{ color: '#94A3B8', fontSize: 20 }} />
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography sx={{ fontWeight: 700, fontSize: 14, color: '#0F172A' }}>
            Client Information
          </Typography>
          {!open && filled && (
            <Typography
              sx={{ fontSize: 12, color: '#64748B', mt: 0.15, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
            >
              {[value.name, value.company].filter(Boolean).join(' · ')}
            </Typography>
          )}
          {!open && !filled && (
            <Typography sx={{ fontSize: 12, color: '#94A3B8', mt: 0.15 }}>
              Optional — shown on the quotation
            </Typography>
          )}
        </Box>

        {/* Filled indicator */}
        {filled && (
          <Box
            sx={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              bgcolor: '#22C55E',
              flexShrink: 0,
            }}
          />
        )}

        <IconButton
          size="small"
          sx={{
            p: 0.5,
            color: '#94A3B8',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.2s',
          }}
          onClick={(e) => { e.stopPropagation(); setOpen((o) => !o); }}
        >
          <ExpandMoreIcon fontSize="small" />
        </IconButton>
      </Box>

      {/* Fields */}
      <Collapse in={open}>
        <Box
          sx={{
            px: { xs: 2, sm: 2.5 },
            pb: 2.5,
            pt: 0.5,
            borderTop: '1px solid #F1F5F9',
          }}
        >
          <Grid container spacing={1.75} sx={{ mt: 0 }}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                label="Client Name"
                placeholder="e.g. Rahim Ahmed"
                value={value.name}
                onChange={set('name')}
                fullWidth
                size="small"
                sx={fieldSx}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <PersonOutlineIcon sx={{ fontSize: 16, color: '#CBD5E1' }} />
                      </InputAdornment>
                    ),
                  },
                }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                label="Company"
                placeholder="e.g. Acme Ltd."
                value={value.company}
                onChange={set('company')}
                fullWidth
                size="small"
                sx={fieldSx}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <BusinessIcon sx={{ fontSize: 16, color: '#CBD5E1' }} />
                      </InputAdornment>
                    ),
                  },
                }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                label="Email"
                placeholder="email@example.com"
                type="email"
                value={value.email}
                onChange={set('email')}
                fullWidth
                size="small"
                sx={fieldSx}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                label="Phone"
                placeholder="+880 1XXXXXXXXX"
                type="tel"
                value={value.phone}
                onChange={set('phone')}
                fullWidth
                size="small"
                sx={fieldSx}
              />
            </Grid>
          </Grid>
        </Box>
      </Collapse>
    </Box>
  );
}
