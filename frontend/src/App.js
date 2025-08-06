import React, { useState, useEffect } from "react";
import "./App.css";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

function App() {
  const [formData, setFormData] = useState({
    visitorName: '',
    purpose: '',
    whomToMeet: '',
    date: '',
    checkOutTime: ''
  });
  
  const [visitors, setVisitors] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  // Submit form to add visitor
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await axios.post(`${API}/addVisitor`, formData);
      
      if (response.data.success) {
        setMessage('Visitor added successfully!');
        setFormData({
          visitorName: '',
          purpose: '',
          whomToMeet: '',
          date: '',
          checkOutTime: ''
        });
        // Refresh visitor list
        fetchVisitors();
      }
    } catch (error) {
      console.error('Error adding visitor:', error);
      setMessage('Error adding visitor. Please try again.');
    }
    
    setLoading(false);
    setTimeout(() => setMessage(''), 3000);
  };

  // Fetch all visitors
  const fetchVisitors = async () => {
    try {
      const response = await axios.get(`${API}/visitors`);
      if (response.data.success) {
        setVisitors(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching visitors:', error);
    }
  };

  useEffect(() => {
    fetchVisitors();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 py-6 flex flex-col justify-center sm:py-12">
      <div className="relative py-3 sm:max-w-xl sm:mx-auto">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-light-blue-500 shadow-lg transform -skew-y-6 sm:skew-y-0 sm:-rotate-6 sm:rounded-3xl"></div>
        <div className="relative px-4 py-10 bg-white shadow-lg sm:rounded-3xl sm:p-20">
          <div className="max-w-md mx-auto">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
                Visitor Management System
              </h1>
            </div>
            
            {/* Message Display */}
            {message && (
              <div className={`mb-4 p-3 rounded ${
                message.includes('successfully') 
                  ? 'bg-green-100 text-green-700' 
                  : 'bg-red-100 text-red-700'
              }`}>
                {message}
              </div>
            )}

            {/* Visitor Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="visitorName" className="block text-sm font-medium text-gray-700">
                  Visitor Name
                </label>
                <input
                  type="text"
                  id="visitorName"
                  name="visitorName"
                  value={formData.visitorName}
                  onChange={handleInputChange}
                  required
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Enter visitor name"
                />
              </div>

              <div>
                <label htmlFor="purpose" className="block text-sm font-medium text-gray-700">
                  Purpose of Visit
                </label>
                <input
                  type="text"
                  id="purpose"
                  name="purpose"
                  value={formData.purpose}
                  onChange={handleInputChange}
                  required
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Enter purpose of visit"
                />
              </div>

              <div>
                <label htmlFor="whomToMeet" className="block text-sm font-medium text-gray-700">
                  Whom to Meet
                </label>
                <input
                  type="text"
                  id="whomToMeet"
                  name="whomToMeet"
                  value={formData.whomToMeet}
                  onChange={handleInputChange}
                  required
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Enter person to meet"
                />
              </div>

              <div>
                <label htmlFor="date" className="block text-sm font-medium text-gray-700">
                  Visit Date
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  required
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>

              <div>
                <label htmlFor="checkOutTime" className="block text-sm font-medium text-gray-700">
                  Check Out Time
                </label>
                <input
                  type="time"
                  id="checkOutTime"
                  name="checkOutTime"
                  value={formData.checkOutTime}
                  onChange={handleInputChange}
                  required
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>

              <div>
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    loading 
                      ? 'bg-gray-400 cursor-not-allowed' 
                      : 'bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500'
                  }`}
                >
                  {loading ? 'Adding Visitor...' : 'Add Visitor'}
                </button>
              </div>
            </form>

            {/* Visitor List */}
            {visitors.length > 0 && (
              <div className="mt-8">
                <h2 className="text-lg font-medium text-gray-900 mb-4">Recent Visitors</h2>
                <div className="space-y-3 max-h-60 overflow-y-auto">
                  {visitors.slice(0, 5).map((visitor, index) => (
                    <div key={index} className="bg-gray-50 p-3 rounded-md border">
                      <div className="text-sm">
                        <p className="font-medium text-gray-900">{visitor.visitorName}</p>
                        <p className="text-gray-600">Purpose: {visitor.purpose}</p>
                        <p className="text-gray-600">Meeting: {visitor.whomToMeet}</p>
                        <p className="text-gray-600">Date: {visitor.date}</p>
                        <p className="text-gray-600">Check Out: {visitor.checkOutTime}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;