import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function ModulesInCohortPage()
{
    const { id } = useParams();
    const [modules, setModules] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() =>
    {
        const fetchModules = async () =>
        {
            try
            {
                const response = await fetch(`http://127.0.0.1:8000/api/module/?delivered_to=${id}`);
                if(!response.ok)
                {
                    throw new Error('Network response was not ok');
                }
                const data = await response.json();
                setModules(data);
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
    fetchModules();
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
    if (!modules) return <p>No modules found</p>;


    return (
    <div className="cohort-modules">
      <h1>Modules for {id}</h1>
      <Link to={`/cohorts/${id}`} className="back-link">
        Back to Cohort
      </Link>

      {modules.length > 0 ? (
        <div className="module-grid">
          {modules.map(module => (
            <div key={module.code} className="module-card">
              <h3><Link to={`/modules/${module.code}`}>{module.code}</Link> {module.full_name}</h3>
            </div>
          ))}
        </div>
      ) : (
        <p>No modules found for this cohort. Create/Add one <Link to={`/modules/create`} className="back-link">Here</Link></p>
      )}
    </div>
    );
}

export default ModulesInCohortPage;