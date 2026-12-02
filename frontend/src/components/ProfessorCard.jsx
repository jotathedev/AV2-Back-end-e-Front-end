import { Box, Card, CardContent, Chip, Stack, Typography } from '@mui/material';
import { FaChalkboardTeacher } from 'react-icons/fa';

export default function ProfessorCard({ professor }) {
  return (
    <Card
      elevation={0}
      sx={{
        height: '100%',
        border: '1px solid',
        borderColor: 'divider',
        borderTop: '4px solid',
        borderTopColor: 'primary.main',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
        '&:hover': {
          transform: 'translateY(-3px)',
          boxShadow: '0 8px 24px rgba(13, 48, 86, 0.10)',
          borderTopColor: 'secondary.main',
        },
      }}
    >
      <CardContent sx={{ p: 2.5 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              bgcolor: '#EBF1F8',
              color: 'primary.main',
            }}
          >
            <FaChalkboardTeacher size={20} />
          </Box>

          <Chip
            label={`ID #${professor.id}`}
            size="small"
            sx={{
              bgcolor: '#FDF8E7',
              color: '#7A5F0F',
              border: '1px solid #E6CA67',
              fontWeight: 700,
            }}
          />
        </Stack>

        <Typography variant="h6" color="primary.main" sx={{ mb: 0.75 }}>
          {professor.nome}
        </Typography>

        <Typography variant="body2" color="text.secondary" fontWeight={500}>
          Área: <Box component="span" sx={{ color: 'text.primary', fontWeight: 600 }}>{professor.area}</Box>
        </Typography>
      </CardContent>
    </Card>
  );
}
