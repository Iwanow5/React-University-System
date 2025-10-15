import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function CreateDegreePage()
{
    const navigate = useNavigate();
    const [degree, setDegree] = useState({
        shortcode: '',
        full_name: '',
    });

    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setDegree((prevDegree) => ({ ...prevDegree, [name]: name === 'shortcode' ? value.toUpperCase() : value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

    try
    {
        const response = await fetch('http://127.0.0.1:8000/api/degree/',
          {
            method: 'POST',
            headers:
            {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(degree),
        });

        if (!response.ok)
        {
            const errorData = await response.json();
            throw new Error(errorData.detail || 'Failed to create degree');
        }

        navigate('/degrees');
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
        <div className="create-degree-container">
        <h1>Create New Degree</h1>
        <Link to="/degrees" className="back-link">
          Back to All Degrees
        </Link>

        <form onSubmit={handleSubmit} className="degree-form">
            <br></br>
          {error && <div className="error">{error}</div>}
  
          <div className="form-group">
            <label htmlFor="shortcode">Shortcode:</label>
            <input
              type="text"
              id="shortcode"
              name="shortcode"
              value={degree.shortcode}
              onChange={handleChange}
              required
              placeholder="e.g. COMSCI"
              pattern="[A-Z0-9]+"
            />
            <small>Uppercase letters and numbers only(Max 5 characters)</small>
          </div>
  
          <div className="form-group">
            <label htmlFor="full_name">Full Name:</label>
            <input
              type="text"
              id="full_name"
              name="full_name"
              value={degree.full_name}
              onChange={handleChange}
              required
              placeholder="e.g. Computer Science"
            />
          </div>

          <br></br>
          <button type="submit" disabled={loading}>
            {loading ? 'Creating...' : 'Create Degree'}
          </button>
        </form>
      </div>
    )
}

export default CreateDegreePage;