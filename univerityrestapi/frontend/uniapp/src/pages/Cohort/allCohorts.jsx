import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  Typography,
  Paper
} from '@mui/material';

function CohortsPage() {
  const [cohorts, setCohorts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCohorts = async () => {
      try
      {
        const response = await fetch('http://127.0.0.1:8000/api/cohort/');
        if(!response.ok)
        {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setCohorts(data);
      }
      catch(error)
      {
        setError(error.message);
      }
      finally
      {
        setLoading(false);
      }
    };

    fetchCohorts();
  }, []);

  if(loading)
    {
      return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center"}}>
        <img alt="Loading" src={`../../funny_loading.gif`}></img>
      </div>
      );
    }
  if(error) return <p>Error: {error}</p>;

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h4" component="h1">
            All Cohorts
          </Typography>
          <Button
            component={Link}
            to="/cohorts/create"
            variant="contained"
            color="primary"
          >
            + Create New Cohort
          </Button>
        </Box>
      </Paper>

      <Grid container spacing={3}>
        {cohorts.map((cohort) => (
          <Grid item xs={12} sm={6} md={4} key={cohort.id}>
            <Card elevation={2}>
              <CardContent>
                <Button
                  component={Link}
                  to={`/cohorts/${cohort.id}`}
                  fullWidth
                  sx={{ textTransform: 'none' }}
                >
                  <Typography variant="h6" component="h2">
                    {cohort.name}
                  </Typography>
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default CohortsPage;