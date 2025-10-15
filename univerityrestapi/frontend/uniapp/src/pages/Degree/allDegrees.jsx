import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './degreesheet.css';

function DegreesPage() {
  const [degrees, setDegrees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDegrees = async () => {
      try
      {
        const response = await fetch('http://127.0.0.1:8000/api/degree/');
        const data = await response.json();
        setDegrees(data);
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

    fetchDegrees();
  }, []);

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


  return (
    <div>
      <h1>All Degrees</h1>
      <table className="degrees-table">
        <thead>
          <tr>
          <th>Shortcode</th>
          <th>Full Name</th>
          </tr>
        </thead>
        <tbody>
          {degrees.map(degree => (
      <tr key={degree.shortcode}>
        <td className="degree-shortcode">
        <Link to={`/degrees/${degree.shortcode}`}>
          {degree.full_name}
        </Link>
        </td>
          <td>{degree.shortcode}</td>
        </tr>
        ))}
        </tbody>
      </table>
    <header className="degrees-header">
      <Link to="/degrees/create" className="create-button">
        + Create New Degree
      </Link>
    </header>
    </div>
  );
}

export default DegreesPage;