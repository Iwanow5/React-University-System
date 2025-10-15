import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  Paper,
  Grid,
  Card,
  CardContent,
  CardActionArea
} from '@mui/material';

function ModulesPage()
{
    const [modules, setModules] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

  useEffect(() => {
    const fetchModules = async () => {
      try
      {
        const response = await fetch('http://127.0.0.1:8000/api/module/');
        const data = await response.json();
        setModules(data);
      }
      catch (error)
      {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchModules();
  }, []);

  if(loading)
  {
    return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center"}}>
      <img alt="Loading" src={`../../funny_loading.gif`}></img>
    </div>
    );
  }
  if (error) return <p>Error: {error}</p>;

  return(
    <Box maxWidth="lg" mx="auto" p={3}>
    <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
        <Typography variant="h3" component="h1">
            All Modules
        </Typography>
        <Button
            component={Link}
            to="/modules/create"
            variant="contained"
            color="primary"
            sx={{ textTransform: 'none' }}
        >
            Create New Module
        </Button>
    </Box>

    {modules.length === 0 ? (
        <Paper elevation={0} sx={{ p: 3, textAlign: 'center' }}>
            <Typography variant="body1">No modules found</Typography>
        </Paper>
    ) : (
        <Grid container spacing={3}>
            {modules.map(module => (
                <Grid item xs={12} sm={6} md={4} key={module.code}>
                    <Card 
                        elevation={3}
                        sx={{
                            height: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                            transition: 'transform 0.2s',
                            '&:hover': {
                                transform: 'translateY(-4px)'
                            }
                        }}
                    >
                        <CardActionArea 
                            component={Link}
                            to={`/modules/${module.code}`}
                            sx={{ 
                                height: '100%',
                                p: 2
                            }}
                        >
                            <CardContent>
                                <Typography variant="h5" component="h2" gutterBottom>
                                    {module.code}
                                </Typography>
                                <Typography variant="body1" color="text.secondary">
                                    {module.full_name}
                                </Typography>
                            </CardContent>
                        </CardActionArea>
                    </Card>
                </Grid>
            ))}
        </Grid>
    )}
</Box>
  );
}

export default ModulesPage;