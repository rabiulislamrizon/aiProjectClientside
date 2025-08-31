import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import LoadingSpinner from './Loading';
import { jwtDecode } from 'jwt-decode';

const PaymentsList = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  let from = location.state?.from?.pathname || "/";

  useEffect(() => {
    const fetchPayments = async () => {
      const token = localStorage.getItem('accessToken');
      if (!token) {
        navigate('/login');
        return;
      }

      try {
        const decodedToken = jwtDecode(token);
        const userEmail = decodedToken.email;

        const response = await fetch(`https://thumbnailgenerateproject02-e84afca2c852.herokuapp.com/orders?email=${userEmail}`, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (!response.ok) {
          if ([401, 403].includes(response.status)) {
            localStorage.removeItem('accessToken');
            navigate(from, { replace: true });
            return;
          }
          throw new Error('Failed to fetch payments');
        }

        const data = await response.json();
        setPayments(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPayments();
  }, [navigate, from]);

  if (loading) return <div><LoadingSpinner /></div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="container mt-4">
      <h2>Payments List</h2>
      <div className="row">
        {payments.map((payment) => (
          <div key={payment._id} className="col-md-4 mb-3">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">{payment.email}</h5>
                {/* Display additional payment information here if needed */}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PaymentsList;
