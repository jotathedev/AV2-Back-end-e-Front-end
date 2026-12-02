import { useEffect, useState } from 'react';
import {
  Alert,
  AppBar,
  Avatar,
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  Chip,
  CircularProgress,
  Container,
  Paper,
  Stack,
  Tab,
  Tabs,
  Toolbar,
  Typography,
} from '@mui/material';
import { PiStudentFill } from 'react-icons/pi';
import { FaChalkboardTeacher } from 'react-icons/fa';
import { MdBook } from 'react-icons/md';
import RefreshIcon from '@mui/icons-material/Refresh';
import { listar } from './services/api';
import Alunos from './components/Alunos';
import Cursos from './components/Cursos';
import Professores from './components/Professores';

export default function App() {
  const [abaAtiva, setAbaAtiva] = useState('alunos');
  const [alunos, setAlunos] = useState([]);
  const [cursos, setCursos] = useState([]);
  const [professores, setProfessores] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erroConexao, setErroConexao] = useState('');

  async function carregarDados() {
    setErroConexao('');
    try {
      const [listaAlunos, listaCursos, listaProfessores] = await Promise.all([
        listar('alunos'),
        listar('cursos'),
        listar('professores'),
      ]);

      setAlunos(listaAlunos);
      setCursos(listaCursos);
      setProfessores(listaProfessores);
    } catch {
      setErroConexao(
        'Não foi possível conectar à API em http://localhost:3001. Verifique se o servidor Express está rodando.'
      );
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarDados();
  }, []);

  const cardsResumo = [
    {
      chave: 'alunos',
      titulo: 'Alunos',
      total: alunos.length,
      icone: <PiStudentFill size={24} />,
    },
    {
      chave: 'cursos',
      titulo: 'Cursos',
      total: cursos.length,
      icone: <MdBook size={24} />,
    },
    {
      chave: 'professores',
      titulo: 'Professores',
      total: professores.length,
      icone: <FaChalkboardTeacher size={24} />,
    },
  ];

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', pb: 6 }}>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: 'primary.main',
          borderBottom: '3px solid',
          borderColor: 'secondary.main',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ py: 1, gap: 2 }}>
            <Avatar
              src="/favicon.png"
              alt="Logo Sistema Acadêmico"
              sx={{
                width: 44,
                height: 44,
                border: '2px solid',
                borderColor: 'secondary.main',
              }}
            />

            <Box sx={{ flexGrow: 1 }}>
              <Stack direction="row" spacing={1.2} alignItems="center">
                <Typography variant="h6" component="h1" sx={{ color: '#fff' }}>
                  Sistema Acadêmico
                </Typography>
                <Chip
                  label="AV2 • Full Stack"
                  size="medium"
                  sx={{
                    bgcolor: 'secondary.main',
                    color: 'primary.main',
                    fontWeight: 700,
                    fontSize: '0.72rem',
                    display: { xs: 'none', sm: 'inline-flex' },
                  }}
                />
              </Stack>
            </Box>

            <Button
              variant="contained"
              color="secondary"
              startIcon={<RefreshIcon />}
              onClick={carregarDados}
              size="small"
            >
              Atualizar
            </Button>
          </Toolbar>
        </Container>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
            gap: 2.5,
            mb: 3.5,
          }}
        >
          {cardsResumo.map((item) => {
            const ativo = abaAtiva === item.chave;
            return (
              <Card
                key={item.chave}
                elevation={ativo ? 3 : 0}
                sx={{
                  border: '2px solid',
                  borderColor: ativo ? 'secondary.main' : 'divider',
                  transition: 'all 0.2s ease',
                }}
              >
                <CardActionArea onClick={() => setAbaAtiva(item.chave)}>
                  <CardContent
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      py: 2.2,
                    }}
                  >
                    <Box>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        fontWeight={600}
                      >
                        {item.titulo}
                      </Typography>
                      <Typography
                        variant="h4"
                        fontWeight={800}
                        color="primary.main"
                      >
                        {item.total}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          color: ativo ? 'secondary.dark' : 'text.secondary',
                          fontWeight: 600,
                        }}
                      >
                        Visualizar
                      </Typography>
                    </Box>

                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: 2.5,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        bgcolor: ativo ? 'primary.main' : '#EBF1F8',
                        color: ativo ? 'secondary.main' : 'primary.main',
                      }}
                    >
                      {item.icone}
                    </Box>
                  </CardContent>
                </CardActionArea>
              </Card>
            );
          })}
        </Box>

        <Paper
          elevation={0}
          sx={{
            mb: 3,
            border: '1px solid',
            borderColor: 'divider',
            overflow: 'hidden',
          }}
        >
          <Tabs
            value={abaAtiva}
            onChange={(_, novaAba) => setAbaAtiva(novaAba)}
            variant="fullWidth"
            textColor="primary"
            TabIndicatorProps={{
              sx: { height: 4, bgcolor: 'secondary.main' },
            }}
          >
            <Tab
              value="alunos"
              icon={<PiStudentFill size={18} />}
              iconPosition="start"
              label={`Alunos (${alunos.length})`}
              sx={{ fontWeight: 700, py: 1.8 }}
            />
            <Tab
              value="cursos"
              icon={<MdBook size={18} />}
              iconPosition="start"
              label={`Cursos (${cursos.length})`}
              sx={{ fontWeight: 700, py: 1.8 }}
            />
            <Tab
              value="professores"
              icon={<FaChalkboardTeacher size={18} />}
              iconPosition="start"
              label={`Professores (${professores.length})`}
              sx={{ fontWeight: 700, py: 1.8 }}
            />
          </Tabs>
        </Paper>

        {erroConexao && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {erroConexao}
          </Alert>
        )}

        {carregando ? (
          <Paper
            elevation={0}
            sx={{
              p: 6,
              textAlign: 'center',
              border: '1px solid',
              borderColor: 'divider',
            }}
          >
            <CircularProgress color="primary" />
            <Typography color="text.secondary" sx={{ mt: 2 }}>
              Carregando dados da API...
            </Typography>
          </Paper>
        ) : (
          <>
            {abaAtiva === 'alunos' && <Alunos alunos={alunos} />}
            {abaAtiva === 'cursos' && <Cursos cursos={cursos} />}
            {abaAtiva === 'professores' && (
              <Professores professores={professores} />
            )}
          </>
        )}
      </Container>
    </Box>
  );
}
