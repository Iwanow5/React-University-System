import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Chip
} from '@mui/material';

function SingleStudentPage() {
  const { student_id } = useParams();
  const [student, setStudent] = useState(null);
  const [grades, setGrades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try
      {
        const studentResponse = await fetch(`http://127.0.0.1:8000/api/student/${student_id}/`);
        if(!studentResponse.ok)
        {
          throw new Error('Student not found');
        }
        const studentData = await studentResponse.json();
        setStudent(studentData);

        const gradesResponse = await fetch(`http://127.0.0.1:8000/api/grade/?student=${student_id}`);
        if(!gradesResponse.ok)
        {
          throw new Error('Grades not found');
        }
        const gradesData = await gradesResponse.json();
        setGrades(gradesData);
      }

      catch(err) 
      {
        setError(err.message);
      }

      finally 
      {
        setLoading(false);
      }
    };

    fetchData();
  }, [student_id]);

  if(loading)
  {
    return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center"}}>
      <img alt="Loading" src={`../../funny_loading.gif`}></img>
    </div>
    );
  }

  if(error)
  {
    return <div className="error">Error: {error}</div>;
  }
  if(!student)
  {
    return <div>Student not found</div>;
  }

  //extracts only needed data
  const student_cohort = student.cohort.split('/').filter(Boolean).pop(); // used for displaying students cohort

  return (
    <Box maxWidth="lg" mx="auto" p={3}>
    <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h3" component="h1">
          {student.first_name} {student.last_name}
        </Typography>
        <Chip 
          label={`ID: ${student.student_id}`} 
          color="primary" 
          variant="outlined"
          sx={{ fontSize: '1rem', p: 1 }}
        />
      </Box>

      <Box mb={4}>
        <Typography variant="h5" gutterBottom sx={{ mb: 2 }}>
          Personal Information
        </Typography>
        <Typography><strong>Email:</strong> {student.email || 'N/A'}</Typography>
        <Typography><strong>Course:</strong> {student_cohort}</Typography>
      </Box>

      <Box>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h5" gutterBottom>
            Grades
          </Typography>
          <Button 
            component={Link}
            to={`/setgrade/${student.student_id}`}
            variant="contained"
            color="primary"
          >
            Set Grade
          </Button>
        </Box>

        {grades.length > 0 ? (
          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 650 }} aria-label="grades table">
              <TableHead>
                <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                  <TableCell><strong>Module</strong></TableCell>
                  <TableCell align="right"><strong>CA Grade</strong></TableCell>
                  <TableCell align="right"><strong>Exam Grade</strong></TableCell>
                  <TableCell align="right"><strong>Total Grade</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {grades.map(grade => {
                  const moduleId = grade.module.split('/').filter(Boolean).pop();
                  return (
                    <TableRow key={grade.module}>
                      <TableCell>
                        <Link to={`/modules/${moduleId}`} style={{ textDecoration: 'none' }}>
                          <Button color="primary">
                            {moduleId}
                          </Button>
                        </Link>
                      </TableCell>
                      <TableCell align="right">{parseFloat(grade.ca_mark).toFixed(2)}</TableCell>
                      <TableCell align="right">{parseFloat(grade.exam_mark).toFixed(2)}</TableCell>
                      <TableCell align="right">{parseFloat(grade.total_grade).toFixed(2)}</TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <Paper elevation={0} sx={{ p: 3, textAlign: 'center' }}>
            <Typography variant="body1">No grades recorded for this student.</Typography>
          </Paper>
        )}
      </Box>
    </Paper>
  </Box>
  );
}

export default SingleStudentPage;