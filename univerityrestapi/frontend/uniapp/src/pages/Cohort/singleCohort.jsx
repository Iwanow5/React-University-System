import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Divider,
  Stack
} from '@mui/material';

function SingleCohortPage()
{
    const { id } = useParams();
    const [cohort, setCohort] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [students, setStudents] = useState([]);

    useEffect(() => {
        const fetchData = async () =>
        {
            try
            {
                const cohortResponse = await fetch(`http://127.0.0.1:8000/api/cohort/${id}/`);
                if (!cohortResponse.ok)
                {
                    throw new Error('Cohort not found');
                }
                setCohort(await cohortResponse.json());

                const studentResponse = await fetch(`http://127.0.0.1:8000/api/student/?cohort=${id}`);
                if (!studentResponse.ok)
                {
                    throw new Error('Student not found');
                }
                setStudents(await studentResponse.json());
            } 
            catch (error)
            {
                setError(error.message);
            }

            finally
            {
                setLoading(false);
            }
        };

    fetchData();
  }, [id]);

  if(loading)
  {
    return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center"}}>
      <img alt="Loading" src={`../../funny_loading.gif`}></img>
    </div>
    );
  }
  if (error) return <p>Error: {error}</p>;
  if (!cohort) return <p>No cohorts found</p>;
  const back_code = cohort.degree.split('/').filter(Boolean).pop(); // used for going back to the degree page


  return (
    <Box maxWidth="lg" mx="auto" p={3}>
    <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Stack direction="row" spacing={2} mb={2}>
            <Button
                component={Link}
                to={`/degrees/${back_code}`}
                variant="outlined"
            >
                Back to Degree
            </Button>
            <Button
                component={Link}
                to={`/modules/delivered_to/${cohort.id}`}
                variant="outlined"
            >
                Modules in Cohort
            </Button>
        </Stack>

        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
            <Typography variant="h3" component="h1">
                {cohort.id}
            </Typography>
            <Chip 
                label={`Year ${cohort.year}`}
                color="primary"
                variant="outlined"
                sx={{ fontSize: '1rem', p: 1 }}
            />
        </Box>

        <Typography variant="h6" mb={3}>
            Total Students: {students.length}
        </Typography>

        <Divider sx={{ my: 3 }} />

        <Typography variant="h5" gutterBottom sx={{ mb: 2 }}>
            Students
        </Typography>

        {students.length > 0 ? (
            <TableContainer component={Paper}>
                <Table sx={{ minWidth: 650 }} aria-label="students table">
                    <TableHead>
                        <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                            <TableCell><strong>ID</strong></TableCell>
                            <TableCell><strong>Name</strong></TableCell>
                            <TableCell><strong>Email</strong></TableCell>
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
                                <TableCell>
                                    {student.first_name} {student.last_name}
                                </TableCell>
                                <TableCell>
                                    {student.email || 'N/A'}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        ) : (
            <Paper elevation={0} sx={{ p: 3, textAlign: 'center' }}>
                <Typography variant="body1">No students found in this cohort.</Typography>
            </Paper>
        )}
    </Paper>
</Box>
  );
}

export default SingleCohortPage;