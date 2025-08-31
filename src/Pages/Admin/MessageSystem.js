// // SupportTicket.js
// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { useAuthState } from 'react-firebase-hooks/auth';
// import auth from '../../firebase.init';


// const SupportTicket = () => {
//     const [user] = useAuthState(auth);
//     const [tickets, setTickets] = useState([]);
//     const [newTicket, setNewTicket] = useState({
//         subject: '',
//         message: '',
//     });


//     // Fetch tickets
//     useEffect(() => {
//         const fetchTickets = async () => {
//             try {
//                 const response = await axios.get(`/support-messages?userEmail=${user.email}`);
//                 setTickets(response.data);
//             } catch (error) {
//                 console.error('Error fetching tickets:', error);
//             }
//         };
//         fetchTickets();
//     }, [user.email]);

//     // Create new ticket
//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         try {
//             const ticketData = {
//                 ticketUserEmail: user.email,
//                 subject: newTicket.subject,
//                 message: newTicket.message,
//                 ticketStatus: 'pending',
//                 timestamp: new Date().toISOString(),
//             };
//             await axios.post('/new-support-message', ticketData);
//             setNewTicket({ subject: '', message: '' });
//             // Refresh tickets
//             const response = await axios.get(`/support-messages?userEmail=${user.email}`);
//             setTickets(response.data);
//         } catch (error) {
//             console.error('Error creating ticket:', error);
//         }
//     };

//     return (
//         <div className="container py-4">
//             <div className="row">
//                 <div className="col-md-4">
//                     {/* New Ticket Form */}
//                     <div className="card" style={{ boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
//                         <div className="card-header bg-primary text-white">
//                             <h5 className="mb-0">Create New Ticket</h5>
//                         </div>
//                         <div className="card-body">
//                             <form onSubmit={handleSubmit}>
//                                 <div className="mb-3">
//                                     <input
//                                         type="text"
//                                         className="form-control"
//                                         placeholder="Subject"
//                                         value={newTicket.subject}
//                                         onChange={(e) => setNewTicket({ ...newTicket, subject: e.target.value })}
//                                         required
//                                     />
//                                 </div>
//                                 <div className="mb-3">
//                                     <textarea
//                                         className="form-control"
//                                         rows="4"
//                                         placeholder="Your message"
//                                         value={newTicket.message}
//                                         onChange={(e) => setNewTicket({ ...newTicket, message: e.target.value })}
//                                         required
//                                         style={{ resize: 'none' }}
//                                     />
//                                 </div>
//                                 <button type="submit" className="btn btn-primary w-100">
//                                     Submit Ticket
//                                 </button>
//                             </form>
//                         </div>
//                     </div>
//                 </div>

//                 <div className="col-md-8">
//                     {/* Tickets List */}
//                     <div className="card" style={{ boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
//                         <div className="card-header bg-secondary text-white">
//                             <h5 className="mb-0">Your Tickets</h5>
//                         </div>
//                         <div className="card-body p-0">
//                             <div className="list-group list-group-flush">
//                                 {tickets.map((ticket) => (
//                                     <div key={ticket._id} className="list-group-item">
//                                         <div className="d-flex justify-content-between align-items-center">
//                                             <h6 className="mb-1">{ticket.subject}</h6>
//                                             <span className={`badge ${ticket.ticketStatus === 'pending' ? 'bg-warning' : 'bg-success'}`}>
//                                                 {ticket.ticketStatus}
//                                             </span>
//                                         </div>
//                                         <p className="mb-1">{ticket.message}</p>
//                                         {ticket.adminMessage && (
//                                             <div className="mt-2 p-2 bg-light rounded">
//                                                 <strong>Admin Reply:</strong>
//                                                 <p className="mb-0">{ticket.adminMessage}</p>
//                                             </div>
//                                         )}
//                                         <small className="text-muted">
//                                             {new Date(ticket.timestamp).toLocaleString()}
//                                         </small>
//                                     </div>
//                                 ))}
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// // AdminSupportDashboard.js
// const AdminSupportDashboard = () => {
//     const [tickets, setTickets] = useState([]);
//     const [reply, setReply] = useState('');
//     const [selectedTicket, setSelectedTicket] = useState(null);

//     useEffect(() => {
//         const fetchAllTickets = async () => {
//             try {
//                 const response = await axios.get('/support-messages');
//                 setTickets(response.data);
//             } catch (error) {
//                 console.error('Error fetching tickets:', error);
//             }
//         };
//         fetchAllTickets();
//     }, []);

//     const handleReply = async (ticketId) => {
//         try {
//             await axios.put(`/support-message-status/${ticketId}`, {
//                 ticketStatus: 'resolved',
//                 adminMessage: reply,
//             });

//             // Refresh tickets
//             const response = await axios.get('/support-messages');
//             setTickets(response.data);
//             setReply('');
//             setSelectedTicket(null);
//         } catch (error) {
//             console.error('Error replying to ticket:', error);
//         }
//     };

//     return (
//         <div className="container py-4">
//             <div className="row">
//                 <div className="col-12">
//                     <div className="card" style={{ boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
//                         <div className="card-header bg-dark text-white">
//                             <h5 className="mb-0">Support Tickets Management</h5>
//                         </div>
//                         <div className="card-body">
//                             <div className="table-responsive">
//                                 <table className="table table-hover">
//                                     <thead>
//                                         <tr>
//                                             <th>User</th>
//                                             <th>Subject</th>
//                                             <th>Status</th>
//                                             <th>Date</th>
//                                             <th>Actions</th>
//                                         </tr>
//                                     </thead>
//                                     <tbody>
//                                         {tickets.map((ticket) => (
//                                             <React.Fragment key={ticket._id}>
//                                                 <tr>
//                                                     <td>{ticket.ticketUserEmail}</td>
//                                                     <td>{ticket.subject}</td>
//                                                     <td>
//                                                         <span className={`badge ${ticket.ticketStatus === 'pending' ? 'bg-warning' : 'bg-success'}`}>
//                                                             {ticket.ticketStatus}
//                                                         </span>
//                                                     </td>
//                                                     <td>{new Date(ticket.timestamp).toLocaleString()}</td>
//                                                     <td>
//                                                         <button
//                                                             className="btn btn-sm btn-primary"
//                                                             onClick={() => setSelectedTicket(ticket._id)}
//                                                         >
//                                                             Reply
//                                                         </button>
//                                                     </td>
//                                                 </tr>
//                                                 {selectedTicket === ticket._id && (
//                                                     <tr>
//                                                         <td colSpan="5">
//                                                             <div className="p-3 bg-light">
//                                                                 <p className="mb-2"><strong>User Message:</strong> {ticket.message}</p>
//                                                                 <div className="mb-3">
//                                                                     <textarea
//                                                                         className="form-control"
//                                                                         rows="3"
//                                                                         value={reply}
//                                                                         onChange={(e) => setReply(e.target.value)}
//                                                                         placeholder="Type your reply..."
//                                                                         style={{ resize: 'none' }}
//                                                                     />
//                                                                 </div>
//                                                                 <div className="d-flex gap-2">
//                                                                     <button
//                                                                         className="btn btn-success"
//                                                                         onClick={() => handleReply(ticket._id)}
//                                                                     >
//                                                                         Send Reply
//                                                                     </button>
//                                                                     <button
//                                                                         className="btn btn-secondary"
//                                                                         onClick={() => setSelectedTicket(null)}
//                                                                     >
//                                                                         Cancel
//                                                                     </button>
//                                                                 </div>
//                                                             </div>
//                                                         </td>
//                                                     </tr>
//                                                 )}
//                                             </React.Fragment>
//                                         ))}
//                                     </tbody>
//                                 </table>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export { SupportTicket, AdminSupportDashboard };