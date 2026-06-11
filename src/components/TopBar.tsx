import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

export default function TopBar() {
  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: '#0F172A',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <Toolbar sx={{ px: { xs: 2, sm: 4 }, minHeight: { xs: 54, sm: 60 } }}>
        {/* Logo mark */}
        <Box
          sx={{
            width: 32,
            height: 32,
            borderRadius: '8px',
            background: 'linear-gradient(135deg, #E07800 0%, #F59E0B 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <Typography sx={{ color: 'white', fontWeight: 800, fontSize: 16, lineHeight: 1 }}>
            P
          </Typography>
        </Box>

        <Typography
          sx={{
            ml: 1.25,
            fontWeight: 800,
            fontSize: { xs: 16, sm: 18 },
            color: 'white',
            letterSpacing: '-0.2px',
          }}
        >
          ProAdman
        </Typography>

        <Box
          sx={{
            ml: 1.5,
            px: 1,
            py: 0.25,
            bgcolor: 'rgba(224,120,0,0.15)',
            border: '1px solid rgba(224,120,0,0.3)',
            borderRadius: '6px',
          }}
        >
          <Typography
            sx={{ fontSize: 10, color: '#F59E0B', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}
          >
            Quotation
          </Typography>
        </Box>

        <Typography
          sx={{
            ml: 'auto',
            fontSize: 11,
            color: '#475569',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            display: { xs: 'none', sm: 'block' },
          }}
        >
          Digital Marketing Agency
        </Typography>
      </Toolbar>
    </AppBar>
  );
}
