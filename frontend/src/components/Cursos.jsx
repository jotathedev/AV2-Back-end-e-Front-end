import { Box, Chip, Paper, Stack, Typography } from '@mui/material';
import CursoCard from './CursoCard';

export default function Cursos({ cursos }) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2.5, sm: 3.5 },
        border: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        spacing={1.5}
        sx={{ mb: 3 }}
      >
        <Box>
          <Typography variant="h5" color="primary.main">
            Cursos
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Lista de cursos carregados diretamente da API Express.
          </Typography>
        </Box>

        <Chip
          label="GET /cursos"
          size="small"
          sx={{
            bgcolor: '#EBF1F8',
            color: 'primary.main',
            fontWeight: 700,
            fontFamily: 'monospace',
          }}
        />
      </Stack>

      {cursos.length === 0 ? (
        <Typography color="text.secondary" align="center" sx={{ py: 4 }}>
          Nenhum curso encontrado na API.
        </Typography>
      ) : (
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(3, 1fr)',
            },
            gap: 2.5,
          }}
        >
          {cursos.map((curso) => (
            <CursoCard key={curso.id} curso={curso} />
          ))}
        </Box>
      )}
    </Paper>
  );
}
