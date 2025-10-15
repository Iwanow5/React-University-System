import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Paper,
  CircularProgress,
  Alert
} from '@mui/material';

function CreateStudentPage()
{
    const navigate = useNavigate();
    const [student, setStudent] = useState({
        student_id: '',
        first_name: '',
        last_name: '',
        cohort: '',
    });

    const [cohorts, setCohorts] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchCohorts = async () => {
            try
            {
                const response = await fetch(`http://127.0.0.1:8000/api/cohort/`);
                const data = await response.json();
                setCohorts(data);
            }
            catch(error)
            {
                console.error('There has been an error fetching the cohorts:', error);
            }
        };
        fetchCohorts();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setStudent((prevStudent) => ({ ...prevStudent, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        let toPost = {
            student_id: student.student_id,
            first_name: student.first_name,
            last_name: student.last_name,
            cohort: student.cohort,
        };
    
        console.log("Sending data:", toPost);

    try
    {
        const response = await fetch('http://127.0.0.1:8000/api/student/',
        {
            method: 'POST',
            headers:
            {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(
                toPost
            ),
        });

        if (!response.ok)
        {
            const errorData = await response.json();
            throw new Error(errorData.detail || 'Failed to create student');
        }

        const newStudent = await response.json();
        navigate(`/students/${newStudent.student_id}`);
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

    if(loading)
    {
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
              Create New Student
          </Typography>
          
          <Button 
              component={Link}
              to="/"
              variant="outlined"
              sx={{ mb: 3 }}
          >
              Home
          </Button>

          {error && (
              <Alert severity="error" sx={{ mb: 3 }}>
                  {error}
              </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit}>
              <FormControl fullWidth sx={{ mb: 2 }}>
                  <TextField
                      label="Student ID"
                      id="student_id"
                      name="student_id"
                      value={student.student_id}
                      onChange={handleChange}
                      required
                      inputProps={{ 
                          pattern: "[0-9]{8}",
                          maxLength: 8
                      }}
                      placeholder="e.g. 12345678"
                  />
              </FormControl>

              <FormControl fullWidth sx={{ mb: 2 }}>
                  <TextField
                      label="First Name"
                      id="first_name"
                      name="first_name"
                      value={student.first_name}
                      onChange={handleChange}
                      required
                      placeholder="e.g. John"
                  />
              </FormControl>

              <FormControl fullWidth sx={{ mb: 2 }}>
                  <TextField
                      label="Last Name"
                      id="last_name"
                      name="last_name"
                      value={student.last_name}
                      onChange={handleChange}
                      required
                      placeholder="e.g. Doe"
                  />
              </FormControl>

              <FormControl fullWidth sx={{ mb: 3 }}>
                  <InputLabel id="cohort-label">Cohort</InputLabel>
                  <Select
                      labelId="cohort-label"
                      id="cohort"
                      name="cohort"
                      value={student.cohort}
                      onChange={handleChange}
                      label="Cohort"
                      required
                  >
                      <MenuItem value="">
                          <em>Select a cohort</em>
                      </MenuItem>
                      {cohorts.map(cohort => (
                          <MenuItem 
                              key={cohort.id} 
                              value={`http://127.0.0.1:8000/api/cohort/${cohort.id}/`}
                          >
                              {cohort.id}
                          </MenuItem>
                      ))}
                  </Select>
              </FormControl>

              <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  disabled={loading}
                  fullWidth
                  size="large"
              >
                  {loading ? <CircularProgress size={24} /> : 'Create Student'}
              </Button>
          </Box>
      </Paper>
  </Box>
    )
}

export default CreateStudentPage;