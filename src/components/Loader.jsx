import { Spinner } from 'react-bootstrap';

function Loader() {
  return (
    <div className="spinner-container">
      <Spinner animation="border" role="status" variant="primary">
        <span className="visually-hidden">Loading...</span>
      </Spinner>
    </div>
  );
}

export default Loader;
