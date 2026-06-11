import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

import type { ClientInfo, PackageWithQty } from '../types';
import { fmt } from '../utils/format';

interface Props {
  activePackages: PackageWithQty[];
  grandTotal: number;
  quotationNumber: string;
  dateStr: string;
  clientInfo: ClientInfo;
}

const cell = {
  base: {
    fontSize: 13,
    color: '#1A1A1A',
    px: { xs: 1.5, sm: 2 },
    py: 1.25,
    borderBottom: '1px solid #EBEBEB',
  },
  head: {
    fontSize: 11,
    fontWeight: 700,
    color: '#888',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.07em',
    px: { xs: 1.5, sm: 2 },
    py: 1,
    bgcolor: 'transparent',
    borderBottom: '1.5px solid #D0D0D0',
  },
};

export default function QuotationDocument({
  activePackages,
  grandTotal,
  quotationNumber,
  dateStr,
  clientInfo,
}: Props) {
  const hasClient = Object.values(clientInfo).some((v) => v.trim() !== '');

  return (
    <Box
      id="q-doc-content"
      sx={{
        bgcolor: '#fff',
        maxWidth: 820,
        mx: 'auto',
        borderRadius: '10px',
        overflow: 'hidden',
        border: '1px solid #DDDDE0',
        boxShadow: '0 2px 16px rgba(0,0,0,0.07)',
        fontFamily: '"DM Sans", sans-serif',
      }}
    >
      {/* ── Header ── */}
      <Box
        sx={{
          px: { xs: 3, sm: 5 },
          pt: { xs: 3, sm: 4 },
          pb: 2.5,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: 2,
          borderBottom: '2px solid #1A1A1A',
        }}
      >
        {/* Brand */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: '8px',
              bgcolor: '#E07800',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Typography sx={{ color: '#fff', fontWeight: 800, fontSize: 20, lineHeight: 1 }}>
              P
            </Typography>
          </Box>
          <Box>
            <Typography sx={{ fontWeight: 800, fontSize: 20, color: '#1A1A1A', lineHeight: 1.2 }}>
              ProAdman
            </Typography>
            <Typography sx={{ fontSize: 12, color: '#888', mt: 0.25 }}>
              Digital Marketing Agency
            </Typography>
          </Box>
        </Box>

        {/* Quotation meta */}
        <Box sx={{ textAlign: 'right' }}>
          <Typography sx={{ fontWeight: 700, fontSize: 14, color: '#1A1A1A' }}>
            {quotationNumber}
          </Typography>
          <Typography sx={{ fontSize: 12, color: '#888', mt: 0.4 }}>{dateStr}</Typography>
          <Typography
            sx={{
              display: 'inline-block',
              mt: 1,
              fontSize: 11,
              fontWeight: 700,
              color: '#E07800',
              border: '1px solid #E07800',
              borderRadius: '4px',
              px: 1,
              py: 0.25,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
            }}
          >
            Service Quotation
          </Typography>
        </Box>
      </Box>

      {/* ── Client info ── */}
      {hasClient && (
        <Box
          sx={{
            px: { xs: 3, sm: 5 },
            py: { xs: 2, sm: 2.5 },
            borderBottom: '1px solid #EBEBEB',
            display: 'flex',
            gap: { xs: 3, sm: 8 },
            flexWrap: 'wrap',
          }}
        >
          <Box>
            <Typography sx={{ fontSize: 10, fontWeight: 700, color: '#888', textTransform: 'uppercase', letterSpacing: '0.1em', mb: 0.75 }}>
              Prepared for
            </Typography>
            {clientInfo.name && (
              <Typography sx={{ fontWeight: 700, fontSize: 15, color: '#1A1A1A' }}>
                {clientInfo.name}
              </Typography>
            )}
            {clientInfo.company && (
              <Typography sx={{ fontSize: 13, color: '#555', mt: 0.25 }}>
                {clientInfo.company}
              </Typography>
            )}
          </Box>

          {(clientInfo.email || clientInfo.phone) && (
            <Box>
              <Typography sx={{ fontSize: 10, fontWeight: 700, color: '#888', textTransform: 'uppercase', letterSpacing: '0.1em', mb: 0.75 }}>
                Contact
              </Typography>
              {clientInfo.email && (
                <Typography sx={{ fontSize: 13, color: '#555' }}>{clientInfo.email}</Typography>
              )}
              {clientInfo.phone && (
                <Typography sx={{ fontSize: 13, color: '#555', mt: 0.25 }}>{clientInfo.phone}</Typography>
              )}
            </Box>
          )}
        </Box>
      )}

      {/* ── Packages ── */}
      <Box sx={{ px: { xs: 2.5, sm: 5 }, py: { xs: 2.5, sm: 3.5 } }}>
        {activePackages.map((pkg, pIdx) => {
          const activeRows = pkg.items.filter((r) => r.qty > 0);
          return (
            <Box key={pkg.id} sx={{ mb: pIdx < activePackages.length - 1 ? 4 : 2 }}>
              {/* Package name */}
              <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1.5, mb: 1.25 }}>
                <Typography sx={{ fontWeight: 700, fontSize: 14, color: '#1A1A1A', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {pkg.name}
                </Typography>
                <Typography sx={{ fontSize: 11, color: '#999', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  {pkg.tier}
                </Typography>
              </Box>

              {/* Table */}
              <TableContainer>
                <Table size="small" sx={{ minWidth: 320 }}>
                  <TableHead>
                    <TableRow>
                      <TableCell sx={cell.head}>Content Type</TableCell>
                      <TableCell align="center" sx={cell.head}>Qty</TableCell>
                      <TableCell align="right" sx={cell.head}>Unit Price</TableCell>
                      <TableCell align="right" sx={cell.head}>Amount</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {activeRows.map((row, rIdx) => (
                      <TableRow key={rIdx}>
                        <TableCell sx={cell.base}>{row.name}</TableCell>
                        <TableCell align="center" sx={{ ...cell.base, fontWeight: 600 }}>
                          {row.qty}
                        </TableCell>
                        <TableCell align="right" sx={{ ...cell.base, color: '#555', whiteSpace: 'nowrap' }}>
                          {fmt(row.pkgPrice)}
                        </TableCell>
                        <TableCell align="right" sx={{ ...cell.base, fontWeight: 700, color: '#1A1A1A', whiteSpace: 'nowrap' }}>
                          {fmt(row.total)}
                        </TableCell>
                      </TableRow>
                    ))}

                    {/* Subtotal row */}
                    <TableRow>
                      <TableCell colSpan={2} sx={{ border: 0, py: 1 }} />
                      <TableCell
                        align="right"
                        sx={{ fontSize: 11, fontWeight: 700, color: '#888', textTransform: 'uppercase', letterSpacing: '0.07em', borderTop: '1px solid #D0D0D0', border: 0, pt: 1.25, pb: 0.5 }}
                      >
                        Subtotal
                      </TableCell>
                      <TableCell
                        align="right"
                        sx={{ fontWeight: 700, fontSize: 14, color: '#E07800', borderTop: '1px solid #D0D0D0', border: 0, pt: 1.25, pb: 0.5, whiteSpace: 'nowrap' }}
                      >
                        {fmt(pkg.pkgTotal)}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>

              {pIdx < activePackages.length - 1 && (
                <Box sx={{ mt: 3, borderTop: '1px dashed #DDDDE0' }} />
              )}
            </Box>
          );
        })}

        {/* ── Grand Total ── */}
        <Box
          sx={{
            borderTop: '2px solid #1A1A1A',
            mt: 2,
            pt: 2,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
          }}
        >
          <Typography sx={{ fontWeight: 700, fontSize: 14, color: '#1A1A1A', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Grand Total
          </Typography>
          <Typography sx={{ fontWeight: 800, fontSize: { xs: 24, sm: 28 }, color: '#E07800', letterSpacing: '-0.5px' }}>
            {fmt(grandTotal)}
          </Typography>
        </Box>
      </Box>

      {/* ── Footer ── */}
      <Box
        sx={{
          px: { xs: 3, sm: 5 },
          py: 1.75,
          borderTop: '1px solid #EBEBEB',
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 1,
        }}
      >
        <Typography sx={{ fontSize: 11, color: '#aaa' }}>
          © {new Date().getFullYear()} ProAdman. All rights reserved.
        </Typography>
        <Typography sx={{ fontSize: 11, color: '#aaa' }}>
          Valid for 30 days from issue date.
        </Typography>
      </Box>
    </Box>
  );
}
