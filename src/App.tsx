import CheckIcon from '@mui/icons-material/Check';
import DescriptionIcon from '@mui/icons-material/Description';
import RefreshIcon from '@mui/icons-material/Refresh';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Snackbar from '@mui/material/Snackbar';
import Typography from '@mui/material/Typography';
import { useEffect, useRef, useState } from 'react';

import ClientInfoForm from './components/ClientInfoForm';
import TopBar from './components/TopBar';
import PackageCard from './components/PackageCard';
import QuotationPreview from './components/QuotationPreview';

import { PACKAGES } from './data/packages';
import type { ClientInfo, PackageWithQty, QuantityMap } from './types';
import { fmt, formatDate, generateQuotationNumber } from './utils/format';

const DRAFT_KEY = 'proadman_draft';

const EMPTY_CLIENT: ClientInfo = { name: '', company: '', email: '', phone: '' };

function loadDraft(): { quantities: QuantityMap; clientInfo: ClientInfo } {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        quantities: parsed.quantities ?? {},
        clientInfo: { ...EMPTY_CLIENT, ...(parsed.clientInfo ?? {}) },
      };
    }
  } catch {}
  return { quantities: {}, clientInfo: EMPTY_CLIENT };
}

type View = 'editor' | 'preview';

interface QuotationState {
  activePackages: PackageWithQty[];
  grandTotal: number;
  quotationNumber: string;
  dateStr: string;
  clientInfo: ClientInfo;
}

export default function App() {
  const initial = loadDraft();

  const [view, setView] = useState<View>('editor');
  const [quantities, setQuantities] = useState<QuantityMap>(initial.quantities);
  const [clientInfo, setClientInfo] = useState<ClientInfo>(initial.clientInfo);
  const [quotation, setQuotation] = useState<QuotationState | null>(null);

  const [snackOpen, setSnackOpen] = useState(false);
  const [savedVisible, setSavedVisible] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);

  const savedTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Auto-save to localStorage whenever quantities or clientInfo change
  useEffect(() => {
    localStorage.setItem(DRAFT_KEY, JSON.stringify({ quantities, clientInfo }));

    // Show "Draft saved" indicator briefly
    if (savedTimer.current) clearTimeout(savedTimer.current);
    setSavedVisible(true);
    savedTimer.current = setTimeout(() => setSavedVisible(false), 2000);

    return () => {
      if (savedTimer.current) clearTimeout(savedTimer.current);
    };
  }, [quantities, clientInfo]);

  const handleQtyChange = (pkgId: number, itemIdx: number, value: number) => {
    setQuantities((prev) => ({
      ...prev,
      [pkgId]: { ...(prev[pkgId] ?? {}), [itemIdx]: value },
    }));
  };

  const handleReset = () => {
    setQuantities({});
    setClientInfo(EMPTY_CLIENT);
    setResetOpen(false);
  };

  const grandTotal = PACKAGES.reduce((sum, pkg) => {
    const pkgQtys = quantities[pkg.id] ?? {};
    return sum + pkg.items.reduce((s, item, idx) => s + (pkgQtys[idx] ?? 0) * item.pkgPrice, 0);
  }, 0);

  const handleGenerate = () => {
    const activePackages: PackageWithQty[] = PACKAGES.map((pkg) => {
      const pkgQtys = quantities[pkg.id] ?? {};
      let pkgTotal = 0;
      const items = pkg.items.map((item, idx) => {
        const qty = pkgQtys[idx] ?? 0;
        const total = qty * item.pkgPrice;
        pkgTotal += total;
        return { ...item, qty, total };
      });
      return { ...pkg, items, pkgTotal, hasQty: items.some((r) => r.qty > 0) };
    }).filter((p) => p.hasQty);

    if (activePackages.length === 0) {
      setSnackOpen(true);
      return;
    }

    setQuotation({
      activePackages,
      grandTotal: activePackages.reduce((s, p) => s + p.pkgTotal, 0),
      quotationNumber: generateQuotationNumber(),
      dateStr: formatDate(new Date()),
      clientInfo,
    });
    setView('preview');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#F1F5F9' }}>
      <TopBar />

      <Container maxWidth="md" sx={{ py: { xs: 3.5, sm: 5 }, px: { xs: 1.5, sm: 3 } }}>

        {view === 'editor' && (
          <>
            {/* Page header */}
            <Box sx={{ mb: { xs: 2.5, sm: 3.5 } }}>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 1.5, flexWrap: 'wrap' }}>
                <Box>
                  <Typography
                    sx={{ fontWeight: 800, fontSize: { xs: 24, sm: 30 }, color: '#0F172A', lineHeight: 1.2, letterSpacing: '-0.5px' }}
                  >
                    Content Package Pricing
                  </Typography>
                  <Typography sx={{ fontSize: 14, color: '#64748B', mt: 0.75 }}>
                    Select quantities below — totals update live.
                  </Typography>
                </Box>

                {/* Reset button */}
                <Button
                  variant="outlined"
                  startIcon={<RefreshIcon sx={{ fontSize: '15px !important' }} />}
                  onClick={() => setResetOpen(true)}
                  size="small"
                  sx={{
                    borderColor: '#E2E8F0',
                    color: '#94A3B8',
                    fontSize: 12,
                    fontWeight: 600,
                    px: 1.75,
                    py: 0.75,
                    borderRadius: '8px',
                    mt: { xs: 0.5, sm: 0.75 },
                    '&:hover': { borderColor: '#FCA5A5', color: '#EF4444', bgcolor: '#FFF5F5' },
                    transition: 'all 0.15s',
                  }}
                >
                  Reset
                </Button>
              </Box>

              {/* Autosave indicator */}
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.5,
                  mt: 1,
                  opacity: savedVisible ? 1 : 0,
                  transition: 'opacity 0.4s',
                  pointerEvents: 'none',
                }}
              >
                <CheckIcon sx={{ fontSize: 13, color: '#22C55E' }} />
                <Typography sx={{ fontSize: 11.5, color: '#86EFAC', fontWeight: 500 }}>
                  Draft saved
                </Typography>
              </Box>
            </Box>

            {/* Client info form */}
            <ClientInfoForm value={clientInfo} onChange={setClientInfo} />

            {/* Package cards */}
            {PACKAGES.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} quantities={quantities} onChange={handleQtyChange} />
            ))}

            {/* Grand total banner */}
            {grandTotal > 0 && (
              <Box
                sx={{
                  bgcolor: '#FFFBF5',
                  border: '1px solid #FDE68A',
                  borderRadius: '10px',
                  px: { xs: 2.5, sm: 3 },
                  py: 1.75,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  mb: 2.5,
                  flexWrap: 'wrap',
                  gap: 1,
                }}
              >
                <Typography sx={{ fontWeight: 600, color: '#92400E', fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Estimated Total
                </Typography>
                <Typography sx={{ fontWeight: 800, color: '#E07800', fontSize: { xs: 22, sm: 26 }, letterSpacing: '-0.5px' }}>
                  {fmt(grandTotal)}
                </Typography>
              </Box>
            )}

            {/* Generate button */}
            <Box sx={{ display: 'flex', justifyContent: 'center', my: { xs: 3, sm: 4.5 } }}>
              <Button
                variant="contained"
                size="large"
                startIcon={<DescriptionIcon />}
                onClick={handleGenerate}
                sx={{
                  px: { xs: 4, sm: 6 },
                  py: { xs: 1.5, sm: 2 },
                  fontSize: { xs: 15, sm: 16 },
                  fontWeight: 800,
                  letterSpacing: 0.3,
                  boxShadow: '0 4px 20px rgba(224,120,0,0.35)',
                  '&:hover': { boxShadow: '0 8px 28px rgba(224,120,0,0.45)', transform: 'translateY(-2px)' },
                  transition: 'transform 0.15s, box-shadow 0.15s',
                }}
              >
                Generate Quotation
              </Button>
            </Box>
          </>
        )}

        {view === 'preview' && quotation && (
          <QuotationPreview
            activePackages={quotation.activePackages}
            grandTotal={quotation.grandTotal}
            quotationNumber={quotation.quotationNumber}
            dateStr={quotation.dateStr}
            clientInfo={quotation.clientInfo}
            onBack={() => setView('editor')}
          />
        )}
      </Container>

      {/* Reset confirmation dialog */}
      <Dialog
        open={resetOpen}
        onClose={() => setResetOpen(false)}
        slotProps={{ paper: { sx: { borderRadius: '12px', px: 1, py: 0.5, maxWidth: 380 } } }}
      >
        <DialogTitle sx={{ fontWeight: 700, fontSize: 16, color: '#0F172A', pb: 0.5 }}>
          Reset everything?
        </DialogTitle>
        <DialogContent>
          <Typography sx={{ fontSize: 14, color: '#64748B' }}>
            This will clear all quantities and client information. The saved draft will also be removed.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ pb: 2, px: 3, gap: 1 }}>
          <Button
            onClick={() => setResetOpen(false)}
            variant="outlined"
            sx={{ borderColor: '#E2E8F0', color: '#475569', borderRadius: '8px', fontWeight: 600, fontSize: 13 }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleReset}
            variant="contained"
            sx={{ bgcolor: '#EF4444', '&:hover': { bgcolor: '#DC2626' }, borderRadius: '8px', fontWeight: 700, fontSize: 13 }}
          >
            Reset
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar — no quantities selected */}
      <Snackbar
        open={snackOpen}
        autoHideDuration={4000}
        onClose={() => setSnackOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={() => setSnackOpen(false)} severity="warning" variant="filled" sx={{ width: '100%' }}>
          Please enter at least one quantity before generating a quotation.
        </Alert>
      </Snackbar>
    </Box>
  );
}
