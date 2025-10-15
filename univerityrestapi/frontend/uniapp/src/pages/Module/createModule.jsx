import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  CircularProgress,
  Alert,
  FormControl,
  FormHelperText
} from '@mui/material';


function CreateModulePage() {
    const navigate = useNavigate();
    const [module, setModule] = useState({
        code: '',
        full_name: '',
        ca_split: '',
        delivered_to: ''
    });

    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setModule(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const deliveredToArr = module.delivered_to
                .split(",")
                .map(s => s.trim())
                .filter(id => id !== "")
                .map(cohortId => `http://127.0.0.1:8000/api/cohort/${cohortId}/`);

            const response = await fetch('http://127.0.0.1:8000/api/module/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    ...module,
                    ca_split: parseInt(module.ca_split, 10),
                    delivered_to: deliveredToArr
                }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.detail || 'Failed to create module');
            }

            navigate('/modules');
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center"}}>
                <img alt="Loading" src={`../../funny_loading.gif`}></img>
            </div>
        );
    }

    return (
      <Box maxWidth="md" mx="auto" p={3}>
      <Paper elevation={3} sx={{ p: 3 }}>
          <Typography variant="h4" gutterBottom>
              Create New Module
          </Typography>
          
          <Button 
              component={Link}
              to="/modules"
              variant="outlined"
              sx={{ mb: 3 }}
          >
              Back to All Modules
          </Button>

          {error && (
              <Alert severity="error" sx={{ mb: 3 }}>
                  {error}
              </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit}>
              <FormControl fullWidth sx={{ mb: 3 }}>
                  <TextField
                      label="Module Code"
                      id="code"
                      name="code"
                      value={module.code}
                      onChange={handleChange}
                      required
                      placeholder="e.g. CSC101"
                  />
              </FormControl>

              <FormControl fullWidth sx={{ mb: 3 }}>
                  <TextField
                      label="Full Name"
                      id="full_name"
                      name="full_name"
                      value={module.full_name}
                      onChange={handleChange}
                      required
                      placeholder="e.g. Introduction to Programming"
                  />
              </FormControl>

              <FormControl fullWidth sx={{ mb: 3 }}>
                  <TextField
                      label="CA Split (%)"
                      id="ca_split"
                      name="ca_split"
                      type="number"
                      value={module.ca_split}
                      onChange={handleChange}
                      required
                      inputProps={{ 
                          min: 0,
                          max: 100
                      }}
                      placeholder="e.g. 40"
                  />
              </FormControl>

              <FormControl fullWidth sx={{ mb: 3 }}>
                  <TextField
                      label="Delivered To (Cohort IDs, comma-separated)"
                      id="delivered_to"
                      name="delivered_to"
                      value={module.delivered_to}
                      onChange={handleChange}
                      required
                      placeholder="e.g. COMBUS1, COMSCI4"
                      multiline
                      rows={2}
                  />
                  <FormHelperText>
                      Enter numeric cohort IDs separated by commas
                  </FormHelperText>
              </FormControl>

              <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  disabled={loading}
                  fullWidth
                  size="large"
              >
                  {loading ? (
                      <>
                          <CircularProgress size={24} sx={{ color: 'white', mr: 2 }} />
                          Creating...
                      </>
                  ) : 'Create Module'}
              </Button>
          </Box>
      </Paper>
  </Box>
    );
}

export default CreateModulePage;