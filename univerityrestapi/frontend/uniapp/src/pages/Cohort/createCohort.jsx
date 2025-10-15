import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './cohortsheet.css';

function CreateCohortPage()
{
    const navigate = useNavigate();
    const [cohort, setCohort] = useState({
        id: '',
        year: 1,
        degree: '',
    });

    const [degrees, setDegrees] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchDegrees = async () => {
            try
            {
                const response = await fetch(`http://127.0.0.1:8000/api/degree/`);
                const data = await response.json();
                setDegrees(data);
            }
            catch(error)
            {
                console.error('There has been an error fectching the degrees:', error);
            }
        };
        fetchDegrees();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setCohort((prevCohort) => ({ ...prevCohort, [name]: value, }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        let toPost = {
            id: cohort.id,
            year: parseInt(cohort.year),
            degree: cohort.degree,
        };
    
        console.log("Sending data:", toPost);

    try
    {
        const response = await fetch('http://127.0.0.1:8000/api/cohort/',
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
            throw new Error(errorData.detail || 'Failed to create cohort');
        }

        navigate('/cohorts');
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
        <div className="create-cohort-container">
        <h1>Create New Cohort</h1>
        <Link to="/cohorts" className="back-link">
          Back to all Cohorts
        </Link>

        <form onSubmit={handleSubmit} className="cohort-form">
            <br></br>
          {error && <div className="error">{error}</div>}
  
          <div className="form-group">
            <label htmlFor="shortcode">Cohort ID:</label>
            <input
              type="text"
              id="id"
              name="id"
              value={cohort.id}
              onChange={handleChange}
              required
              placeholder="e.g. COMSCI2"
            />
          </div>
  
          <div className="form-group">
            <label htmlFor="year">Year:</label>
            <input
              type="number"
              id="year"
              name="year"
              value={cohort.year}
              onChange={handleChange}
              min="1"
              max="8"
              required
              placeholder="e.g. 3"
            />
          </div>

          <div className="form-group">
            <label htmlFor="degree">Degree:</label>
            <select
                id="degree"
                name="degree"
                value={cohort.degree}
                onChange={handleChange}
                required
                placeholder="-----"
            >
                <option value="">Select a degree</option>
                {degrees.map(degree => (
                    <option key={degree.shortcode} value={`http://127.0.0.1:8000/api/degree/${degree.shortcode}/`}>
                        {degree.shortcode} - {degree.full_name}
                    </option>
                ))}
                </select>
            </div>

            <br></br>
            <button type="submit" disabled={loading}>
            {loading ? 'Creating...' : 'Create Cohort'}
            </button>
        </form>
      </div>
    )
}

export default CreateCohortPage;