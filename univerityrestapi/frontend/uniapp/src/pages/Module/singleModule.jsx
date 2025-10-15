import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  Divider,
  Paper,
} from '@mui/material';

function SingleModulesPage()
{
    const {code} = useParams();
    const [module, setModule] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

  useEffect(() => {
    const fetchModule = async () => {
      try
      {
        const response = await fetch(`http://127.0.0.1:8000/api/module/${code}/`);
        if(!response.ok)
        {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setModule(data);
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

    fetchModule();
  }, [code]);

    if(loading)
    {
        return <p>Loading modules</p>;
    }
    if(error)
    {
        return <p>Error: {error}</p>;
    }
    if(!module)
    {
        return <p>No modules found</p>;
    }
  
    if(loading)
    {
      return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center"}}>
        <img alt="Loading" src={`../../funny_loading.gif`}></img>
      </div>
      );
    }


  return(
    <Box maxWidth="lg" mx="auto" p={3}>
    <Paper elevation={3} sx={{ p: 3 }}>
        <Box mb={3}>
            <Button 
                component={Link}
                to="/modules"
                variant="outlined"
                startIcon={<span>←</span>}
                sx={{ mb: 3 }}
            >
                Back to all Modules
            </Button>
            
            <Typography variant="h2" component="h1" sx={{ mb: 1 }}>
                <Box component="span" sx={{ color: 'primary.main', fontWeight: 'bold' }}>
                    {module.code}
                </Box>
                <Box component="span" sx={{ ml: 1 }}>
                    {module.full_name}
                </Box>
            </Typography>
            <Divider sx={{ my: 2 }} />
        </Box>

        <Box display="flex" flexDirection={{ xs: 'column', md: 'row' }} gap={4}>
            <Box flex={1}>
                <Typography variant="h5" gutterBottom sx={{ mb: 2 }}>
                    Module Details
                </Typography>
                
                <Box sx={{ display: 'grid', gridTemplateColumns: 'max-content 1fr', gap: 2 }}>
                    <Typography variant="body1" fontWeight="bold">Code:</Typography>
                    <Typography variant="body1">{module.code}</Typography>
                    
                    <Typography variant="body1" fontWeight="bold">Full Name:</Typography>
                    <Typography variant="body1">{module.full_name}</Typography>
                    

                    <Typography variant="body1" fontWeight="bold">CA Split:</Typography>
                    <Typography variant="body1">
                        {module.ca_split ? `${module.ca_split}%` : 'N/A'}
                    </Typography>
                </Box>
            </Box>

            <Box sx={{ width: { xs: '100%', md: '300px' } }}>
                <Paper elevation={2} sx={{ p: 2, height: '100%' }}>
                    <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
                        Actions
                    </Typography>
                    
                    <Button
                        component={Link}
                        to={`/modules/${module.code}/students`}
                        variant="contained"
                        color="primary"
                        fullWidth
                        sx={{ mb: 2 }}
                    >
                        View Students in Module
                    </Button>
                </Paper>
            </Box>
        </Box>
    </Paper>
</Box>
  );
}

export default SingleModulesPage;