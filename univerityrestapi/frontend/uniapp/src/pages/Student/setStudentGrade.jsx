import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Paper,
  CircularProgress,
  Alert
} from '@mui/material';

function SetStudentGrade() {
    const { student_id } = useParams();
    const [student, setStudent] = useState({});
    const [grades, setGrades] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const [inputs, setInputs] = useState({
        ca: "",
        exam: "",
        //gradeObject: null
    });

    const [selectedOption, setSelectedOption] = useState(null);
    const [formError, setFormError] = useState("");

    useEffect(() => {
        const fetchData = async () => {
            try
            {
                const [studentRes, gradesRes] = await Promise.all([
                    fetch(`http://127.0.0.1:8000/api/student/${student_id}`),
                    fetch(`http://127.0.0.1:8000/api/grade/?student=${student_id}`)
                ]);

                if(!studentRes.ok || !gradesRes.ok)
                {
                    throw new Error('Failed to fetch data');
                }

                const [studentData, gradesData] = await Promise.all([
                    studentRes.json(),
                    gradesRes.json()
                ]);

                setStudent(studentData);
                setGrades(gradesData);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [student_id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setInputs(prev => ({ ...prev, [name]: value }));
    };

    const handleSelect = (e) => {
      const gradeId = e.target.value;
      const selectedGrade = grades.find(grade => grade.id.toString() === gradeId);
      setSelectedOption(selectedGrade); // Store the full grade object
      if (formError) setFormError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!selectedOption) {
            setFormError("Please select a module");
            return;
        }

        if (!inputs.ca || !inputs.exam) {
            setFormError("Please fill all fields");
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const toPost = {
              module: selectedOption.module, // Full URL
              ca_mark: parseFloat(inputs.ca), // Convert to number
              exam_mark: parseFloat(inputs.exam), // Convert to number
              cohort: selectedOption.cohort, // Full URL
              student: `http://127.0.0.1:8000/api/student/${student_id}/`, // Full URL
            };

            console.log("Sending data:", toPost);

            const url = selectedOption.id 
            ? `http://127.0.0.1:8000/api/grade/${selectedOption.id}/` // UPDATE
            : 'http://127.0.0.1:8000/api/grade/'; // CREATE

            const method = selectedOption.id ? 'PUT' : 'POST';

            const response = await fetch(url, {
                method: method,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(toPost),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.detail || 'Failed to update grade');
            }

            // Navigate to the student details page after successful update
            navigate(`/students/${student_id}`);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    const getModCode = (url) => {
        return url?.split("/")?.filter(Boolean)?.pop() || "";
    };

    if(loading)
      {
        return (
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center"}}>
          <img alt="Loading" src={`../../funny_loading.gif`}></img>
        </div>
        );
      }
    
    if (error) {
        return (
            <div className="error-container">
                <h2>Error</h2>
                <p>{error}</p>
            </div>
        );
    }

    return (
      <Box maxWidth="md" mx="auto" p={3}>
      <Paper elevation={3} sx={{ p: 3 }}>
          <Typography variant="h4" gutterBottom>
              Edit Grades
          </Typography>
          
          <Button 
              component={Link}
              to={`/students/${student.student_id}`}
              variant="outlined"
              sx={{ mb: 3 }}
          >
              Back to Student
          </Button>

          <Box mb={4}>
              <Typography variant="h5" gutterBottom>
                  Editing grades for {student.first_name} {student.last_name}
              </Typography>
              <Typography>Student ID: {student.student_id}</Typography>
          </Box>

          <Box component="form" onSubmit={handleSubmit}>
              {formError && (
                  <Alert severity="error" sx={{ mb: 2 }}>
                      {formError}
                  </Alert>
              )}

              <FormControl fullWidth sx={{ mb: 2 }}>
                  <TextField
                      label="CA Mark"
                      id="ca"
                      name="ca"
                      type="number"
                      value={inputs.ca}
                      onChange={handleChange}
                      required
                      inputProps={{ min: 0, max: 100 }}
                  />
              </FormControl>

              <FormControl fullWidth sx={{ mb: 2 }}>
                  <TextField
                      label="Exam Mark"
                      id="exam"
                      name="exam"
                      type="number"
                      value={inputs.exam}
                      onChange={handleChange}
                      required
                      inputProps={{ min: 0, max: 100 }}
                  />
              </FormControl>

              <FormControl fullWidth sx={{ mb: 3 }}>
                  <InputLabel id="module-label">Module</InputLabel>
                  <select
                        id="module"
                        value={selectedOption?.id || ""}
                        onChange={handleSelect}
                        required
                    >
                        <option value="">Select a module</option>
                        {grades.map(grade => (
                            <option key={grade.id} value={grade.id}>
                                {getModCode(grade.module)}
                            </option>
                        ))}
                    </select>
              </FormControl>

              <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  disabled={loading}
                  fullWidth
              >
                  {loading ? <CircularProgress size={24} /> : 'Update Grade'}
              </Button>
          </Box>
      </Paper>
  </Box>
    );
}

export default SetStudentGrade;