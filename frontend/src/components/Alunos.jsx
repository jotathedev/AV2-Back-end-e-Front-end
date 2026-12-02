import { Box, Chip, Paper, Stack, Typography } from '@mui/material';
import AlunoCard from './AlunoCard';

export default function Alunos({ alunos }) {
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
            Alunos
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Lista de alunos carregados diretamente da API Express.
          </Typography>
        </Box>

        <Chip
          label="GET /alunos"
          size="small"
          sx={{
            bgcolor: '#EBF1F8',
            color: 'primary.main',
            fontWeight: 700,
            fontFamily: 'monospace',
          }}
        />
      </Stack>

      {alunos.length === 0 ? (
        <Typography color="text.secondary" align="center" sx={{ py: 4 }}>
          Nenhum aluno encontrado na API.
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
          {alunos.map((aluno) => (
            <AlunoCard key={aluno.id} aluno={aluno} />
          ))}
        </Box>
      )}
    </Paper>
  );
}
