import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import './degreesheet.css';

function SingleDegreePage() {
  const { code } = useParams();
  const [degree, setDegree] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cohorts, setCohorts] = useState([]);

  useEffect(() => {
    const fetchDegree = async () => {
      try
      {
        const degreeResponse = await fetch(`http://127.0.0.1:8000/api/degree/${code}/`);
        if(!degreeResponse.ok)
        {
          throw new Error('Degree not found');
        }

        const degreeData = await degreeResponse.json();
        setDegree(degreeData);

        const cohortResponse = await fetch(`http://127.0.0.1:8000/api/cohort/?degree=${code}`); 
        if(!cohortResponse.ok)
        {
          throw new Error('Cohort not found');
        }
        
        const cohortData = await cohortResponse.json();
        setCohorts(cohortData);
      }

      catch(error)
      {
        console.error('Error fetching degrees:', error);
        setError(error.message);
      }

      finally
      {
        setLoading(false);
      }
    };

    fetchDegree();
  }, [code]);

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
    return <p>Error: {error}</p>;
  }
  
  if(!degree)
  {
  return <p>No degrees found</p>;
  }


  return (
    <div className="single-degree-container">
    <header className="degree-header">
      <Link to="/degrees" className="back-link">
        ← Back to All Degrees
      </Link>
      <h1 className="degree-title">
        <span className="degree-code">{degree.shortcode}</span>: <span className="degree-name">{degree.full_name}</span>
      </h1>
    </header>

    <div className="degree-content">
      <section className="cohorts-section">
        <div className="section-header">
          <h2>Cohorts</h2>
          <Link to={`/cohorts/create?degree=${code}`} className="create-button">
            + Create New Cohort
          </Link>
        </div>

        {cohorts.length > 0 ? (
          <div className="cohorts-grid">
            {cohorts.map(cohort => (
              <div key={cohort.id} className="cohort-card">
                  <h3 className="cohort-id">{cohort.id}</h3>
                  <div className="cohort-meta">
                    {cohort.name && (
                      <span className="cohort-specialization">{cohort.name}</span>
                    )}
                  </div>
                  <Link to={`/cohorts/${cohort.id}`} className="cohort-link">
                  <span className="view-details">View Details →</span>
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-cohorts">
            <p>No cohorts found for this degree</p>
            <Link to={`/cohorts/create?degree=${code}`} className="action-button">
              Create First Cohort
            </Link>
          </div>
        )}
      </section>
    </div>
  </div>
  );
}

export default SingleDegreePage;