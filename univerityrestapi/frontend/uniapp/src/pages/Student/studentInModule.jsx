import React, { useEffect, useState } from 'react';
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
} from '@mui/material';

function ModuleStudentsPage() {
    const { code } = useParams();
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchStudents = async () => {
            setLoading(true);
            setError(null);

            try {
                const gradesResponse = await fetch(`http://127.0.0.1:8000/api/grade/?module=${code}`);
                if (!gradesResponse.ok) {
                    throw new Error('Failed to fetch module grades');
                }
                const gradesData = await gradesResponse.json();

                const studentIds = gradesData.map(grade => 
                    grade.student.split('/').filter(Boolean).pop()
                );
                const uniqueIds = [...new Set(studentIds)];

                const studentResponses = await Promise.all(
                    uniqueIds.map(id => 
                        fetch(`http://127.0.0.1:8000/api/student/${id}/`)
                            .then(res => {
                                if (!res.ok) throw new Error(`Failed to fetch student ${id}`);
                                return res.json();
                            })
                    )
                );

                setStudents(studentResponses);
            } catch (err) {
                console.error('Error fetching students:', err);
                setError('Failed to load student data');
            } finally {
                setLoading(false);
            }
        };

        fetchStudents();
    }, [code]);

    if (loading) {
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
                <Link to="/" className="back-link">Return to Home</Link>
            </div>
        );
    }

    return (
      <Box maxWidth="lg" mx="auto" p={3}>
      <Paper elevation={3} sx={{ p: 3 }}>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
              <Typography variant="h3" component="h1">
                  Students in Module: {code}
              </Typography>
              <Button 
                  component={Link}
                  to="/modules"
                  variant="outlined"
                  sx={{ textTransform: 'none' }}
              >
                  Back to All Modules
              </Button>
          </Box>

          {students.length === 0 ? (
              <Paper elevation={0} sx={{ p: 3, textAlign: 'center' }}>
                  <Typography variant="body1">No students found for this module.</Typography>
              </Paper>
          ) : (
              <TableContainer component={Paper}>
                  <Table sx={{ minWidth: 650 }} aria-label="students table">
                      <TableHead>
                          <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                              <TableCell><strong>Student ID</strong></TableCell>
                              <TableCell><strong>First Name</strong></TableCell>
                              <TableCell><strong>Last Name</strong></TableCell>
                          </TableRow>
                      </TableHead>
                      <TableBody>
                          {students.map(student => (
                              <TableRow key={student.student_id}>
                                  <TableCell>
                                      <Link 
                                          to={`/students/${student.student_id}`} 
                                          style={{ textDecoration: 'none' }}
                                      >
                                          <Button color="primary">
                                              {student.student_id}
                                          </Button>
                                      </Link>
                                  </TableCell>
                                  <TableCell>{student.first_name}</TableCell>
                                  <TableCell>{student.last_name}</TableCell>
                              </TableRow>
                          ))}
                      </TableBody>
                  </Table>
              </TableContainer>
          )}
      </Paper>
  </Box>
    );
}

export default ModuleStudentsPage;