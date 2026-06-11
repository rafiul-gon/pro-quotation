import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

import type { Package, QuantityMap } from '../types';
import { fmt } from '../utils/format';

interface Props {
  pkg: Package;
  quantities: QuantityMap;
  onChange: (pkgId: number, itemIdx: number, value: number) => void;
}

const TIER_COLORS: Record<string, string> = {
  'Lets Go': '#E07800',
  Standard: '#334155',
};

const thCellSx = {
  fontSize: 11,
  fontWeight: 600,
  textTransform: 'uppercase' as const,
  letterSpacing: '0.06em',
  color: '#94A3B8',
  py: 1.25,
  px: { xs: 1.5, sm: 2 },
  borderBottom: '1px solid #F1F5F9',
  bgcolor: 'transparent',
  whiteSpace: 'nowrap' as const,
};

export default function PackageCard({ pkg, quantities, onChange }: Props) {
  const pkgQtys = quantities[pkg.id] ?? {};
  const pkgTotal = pkg.items.reduce((sum, item, idx) => {
    return sum + (pkgQtys[idx] ?? 0) * item.pkgPrice;
  }, 0);

  const tierColor = TIER_COLORS[pkg.tier] ?? '#334155';

  return (
    <Card
      elevation={0}
      sx={{
        mb: 2.5,
        overflow: 'hidden',
        border: '1px solid #E2E8F0',
        borderRadius: '12px',
        boxShadow: '0 1px 6px rgba(0,0,0,0.05)',
      }}
    >
      {/* ── Header ── */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          px: { xs: 2, sm: 2.5 },
          py: 1.75,
          bgcolor: '#1A1A2E',
          borderLeft: `4px solid ${tierColor}`,
          gap: 1.5,
        }}
      >
        <Typography
          sx={{ color: '#F8FAFC', fontWeight: 700, fontSize: { xs: 13.5, sm: 15 }, flex: 1 }}
        >
          {pkg.name}
        </Typography>
        <Box
          sx={{
            bgcolor: tierColor,
            color: '#fff',
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            px: 1.25,
            py: 0.4,
            borderRadius: '6px',
            flexShrink: 0,
          }}
        >
          {pkg.tier}
        </Box>
      </Box>

      {/* ── Table ── */}
      <TableContainer sx={{ overflowX: 'auto' }}>
        <Table sx={{ minWidth: 440 }}>
          <TableHead>
            <TableRow>
              <TableCell sx={thCellSx}>Content Type</TableCell>
              <TableCell align="right" sx={thCellSx}>Without Pkg</TableCell>
              <TableCell align="right" sx={thCellSx}>Pkg Price</TableCell>
              <TableCell align="center" sx={{ ...thCellSx, minWidth: 90 }}>Qty</TableCell>
              <TableCell align="right" sx={{ ...thCellSx, pr: { xs: 2, sm: 2.5 } }}>Total</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {pkg.items.map((item, idx) => {
              const qty = pkgQtys[idx] ?? 0;
              const rowTotal = qty * item.pkgPrice;
              return (
                <TableRow
                  key={idx}
                  sx={{
                    '&:not(:last-child) td': { borderBottom: '1px solid #F8FAFC' },
                    '&:last-child td': { borderBottom: 'none' },
                    '&:hover': { bgcolor: '#FAFBFC' },
                    transition: 'background 0.12s',
                  }}
                >
                  {/* Content Type */}
                  <TableCell
                    sx={{
                      fontSize: { xs: 12.5, sm: 13.5 },
                      fontWeight: 500,
                      color: '#1E293B',
                      py: { xs: 1.5, sm: 1.75 },
                      px: { xs: 1.5, sm: 2 },
                    }}
                  >
                    {item.name}
                  </TableCell>

                  {/* Without Pkg */}
                  <TableCell
                    align="right"
                    sx={{
                      fontSize: { xs: 12, sm: 13 },
                      color: '#94A3B8',
                      py: { xs: 1.5, sm: 1.75 },
                      px: { xs: 1.5, sm: 2 },
                      whiteSpace: 'nowrap',
                      textDecoration: 'line-through',
                    }}
                  >
                    {fmt(item.woPrice)}
                  </TableCell>

                  {/* Pkg Price */}
                  <TableCell
                    align="right"
                    sx={{
                      fontSize: { xs: 12.5, sm: 13.5 },
                      fontWeight: 600,
                      color: '#475569',
                      py: { xs: 1.5, sm: 1.75 },
                      px: { xs: 1.5, sm: 2 },
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {fmt(item.pkgPrice)}
                  </TableCell>

                  {/* Qty — number-only input */}
                  <TableCell
                    align="center"
                    sx={{ py: 1, px: { xs: 1, sm: 1.5 } }}
                  >
                    <Box
                      component="input"
                      type="number"
                      min={0}
                      step={1}
                      value={qty === 0 ? '' : qty}
                      placeholder="0"
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        const raw = e.target.value;
                        const parsed = parseInt(raw, 10);
                        onChange(pkg.id, idx, isNaN(parsed) || parsed < 0 ? 0 : parsed);
                      }}
                      onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                        if (['-', '+', 'e', 'E', '.'].includes(e.key)) e.preventDefault();
                      }}
                      onWheel={(e: React.WheelEvent<HTMLInputElement>) => e.currentTarget.blur()}
                      sx={{
                        width: { xs: 58, sm: 68 },
                        height: { xs: 36, sm: 40 },
                        textAlign: 'center',
                        fontFamily: 'inherit',
                        fontSize: { xs: 14, sm: 15 },
                        fontWeight: 700,
                        color: '#1D4ED8',
                        bgcolor: '#EFF6FF',
                        border: '1.5px solid #BFDBFE',
                        borderRadius: '8px',
                        outline: 'none',
                        cursor: 'text',
                        display: 'block',
                        mx: 'auto',
                        transition: 'border-color 0.15s, box-shadow 0.15s',
                        '&:focus': {
                          borderColor: '#3B82F6',
                          boxShadow: '0 0 0 3px rgba(59,130,246,0.15)',
                        },
                        '&::-webkit-outer-spin-button': { WebkitAppearance: 'none', margin: 0 },
                        '&::-webkit-inner-spin-button': { WebkitAppearance: 'none', margin: 0 },
                        '&[type=number]': { MozAppearance: 'textfield' },
                      }}
                    />
                  </TableCell>

                  {/* Total */}
                  <TableCell
                    align="right"
                    sx={{
                      fontWeight: 700,
                      fontSize: { xs: 12.5, sm: 14 },
                      color: rowTotal === 0 ? '#CBD5E1' : '#E07800',
                      py: { xs: 1.5, sm: 1.75 },
                      px: { xs: 1.5, sm: 2.5 },
                      whiteSpace: 'nowrap',
                      transition: 'color 0.2s',
                    }}
                  >
                    {rowTotal === 0 ? '—' : fmt(rowTotal)}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      {/* ── Package Total ── */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          px: { xs: 2, sm: 2.5 },
          py: { xs: 1.25, sm: 1.5 },
          bgcolor: pkgTotal > 0 ? '#FFF7ED' : '#F8FAFC',
          borderTop: `1px solid ${pkgTotal > 0 ? '#FED7AA' : '#F1F5F9'}`,
          transition: 'background 0.3s, border-color 0.3s',
        }}
      >
        <Typography
          sx={{
            fontSize: 12,
            fontWeight: 600,
            color: '#94A3B8',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          }}
        >
          Package Total
        </Typography>
        <Typography
          sx={{
            ml: 'auto',
            fontSize: { xs: 17, sm: 20 },
            fontWeight: 800,
            color: pkgTotal > 0 ? '#E07800' : '#CBD5E1',
            transition: 'color 0.3s',
          }}
        >
          {pkgTotal > 0 ? fmt(pkgTotal) : '—'}
        </Typography>
      </Box>
    </Card>
  );
}
