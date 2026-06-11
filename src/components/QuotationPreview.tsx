import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import DownloadIcon from '@mui/icons-material/Download';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import type { ClientInfo, PackageWithQty } from '../types';
import { fmt } from '../utils/format';
import QuotationDocument from './QuotationDocument';

interface Props {
  activePackages: PackageWithQty[];
  grandTotal: number;
  quotationNumber: string;
  dateStr: string;
  clientInfo: ClientInfo;
  onBack: () => void;
}

export default function QuotationPreview({
  activePackages,
  grandTotal,
  quotationNumber,
  dateStr,
  clientInfo,
  onBack,
}: Props) {
  return (
    <Box>
      {/* ── Top action bar ── */}
      <Box
        className="no-print"
        sx={{
          maxWidth: 820,
          mx: 'auto',
          mb: 2.5,
        }}
      >
        {/* Breadcrumb */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 2 }}>
          <Typography
            onClick={onBack}
            sx={{
              fontSize: 13,
              color: '#64748B',
              cursor: 'pointer',
              '&:hover': { color: '#E07800' },
              transition: 'color 0.15s',
            }}
          >
            Editor
          </Typography>
          <Typography sx={{ fontSize: 13, color: '#CBD5E1' }}>/</Typography>
          <Typography sx={{ fontSize: 13, color: '#0F172A', fontWeight: 600 }}>
            Quotation Preview
          </Typography>
        </Box>

        {/* Action card */}
        <Box
          sx={{
            bgcolor: 'white',
            border: '1px solid #E2E8F0',
            borderRadius: '12px',
            px: { xs: 2, sm: 3 },
            py: { xs: 2, sm: 2.25 },
            display: 'flex',
            alignItems: 'center',
            gap: { xs: 1.5, sm: 2 },
            flexWrap: 'wrap',
            boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
          }}
        >
          {/* Left: quotation meta */}
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography sx={{ fontSize: 13, fontWeight: 700, color: '#0F172A', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {quotationNumber}
              {clientInfo.name && (
                <Box component="span" sx={{ color: '#64748B', fontWeight: 500, ml: 1 }}>
                  · {clientInfo.name}
                </Box>
              )}
            </Typography>
            <Typography sx={{ fontSize: 12, color: '#94A3B8', mt: 0.25 }}>
              {dateStr} · {fmt(grandTotal)} total
            </Typography>
          </Box>

          {/* Right: buttons */}
          <Box sx={{ display: 'flex', gap: 1, flexShrink: 0 }}>
            <Button
              variant="outlined"
              startIcon={<ArrowBackIcon sx={{ fontSize: '16px !important' }} />}
              onClick={onBack}
              size="small"
              sx={{
                borderColor: '#E2E8F0',
                color: '#475569',
                fontSize: 13,
                fontWeight: 600,
                px: 2,
                py: 0.875,
                borderRadius: '8px',
                '&:hover': { borderColor: '#CBD5E1', bgcolor: '#F8FAFC' },
              }}
            >
              Edit
            </Button>
            <Button
              variant="contained"
              startIcon={<DownloadIcon sx={{ fontSize: '16px !important' }} />}
              onClick={() => window.print()}
              size="small"
              sx={{
                bgcolor: '#E07800',
                color: 'white',
                fontSize: 13,
                fontWeight: 700,
                px: 2.5,
                py: 0.875,
                borderRadius: '8px',
                boxShadow: '0 2px 8px rgba(224,120,0,0.35)',
                '&:hover': { bgcolor: '#C96800', boxShadow: '0 4px 14px rgba(224,120,0,0.45)' },
              }}
            >
              Save as PDF
            </Button>
          </Box>
        </Box>

        {/* Print tip — subtle info row */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            mt: 1.25,
            px: 1,
          }}
        >
          <InfoOutlinedIcon sx={{ fontSize: 14, color: '#94A3B8', flexShrink: 0 }} />
          <Typography sx={{ fontSize: 11.5, color: '#94A3B8' }}>
            In the print dialog, enable{' '}
            <Box component="span" sx={{ fontWeight: 700, color: '#64748B' }}>
              More settings → Background graphics
            </Box>{' '}
            to preserve all colors.
          </Typography>
        </Box>
      </Box>

      {/* ── Quotation document ── */}
      <QuotationDocument
        activePackages={activePackages}
        grandTotal={grandTotal}
        quotationNumber={quotationNumber}
        dateStr={dateStr}
        clientInfo={clientInfo}
      />

      <Box sx={{ height: 48 }} />
    </Box>
  );
}
