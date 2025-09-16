
'use client';
import React, { useState, useEffect } from 'react';

// Constants
const TRAVEL_OPTIONS = [
  { id: 'car', name: 'Car', factor: 0.2 },
  { id: 'train', name: 'Train', factor: 0.05 },
  { id: 'plane', name: 'Plane', factor: 0.25 }
];

const ACCOMMODATION_OPTIONS = [
  { id: 'hotel', name: 'Hotel', factor: 30 },
  { id: 'hostel', name: 'Hostel', factor: 10 },
  { id: 'camping', name: 'Camping', factor: 2 }
];

const ACTIVITY_OPTIONS = [
  { id: 'diving', name: 'Diving', factor: 50 },
  { id: 'museum', name: 'Museum', factor: 5 },
  { id: 'hiking', name: 'Hiking', factor: 2 }
];

// Simple calculation function
const calculateCarbon = (travel, accommodation, activities, distance, nights, selectedActivities) => {
  const travelCarbon = travel ? travel.factor * distance : 0;
  const accommodationCarbon = accommodation ? accommodation.factor * nights : 0;
  const activitiesCarbon = selectedActivities.reduce((total, activityId) => {
    const activity = activities.find(a => a.id === activityId);
    return total + (activity ? activity.factor : 0);
  }, 0);
  
  return {
    travel: travelCarbon,
    accommodation: accommodationCarbon,
    activities: activitiesCarbon,
    total: travelCarbon + accommodationCarbon + activitiesCarbon
  };
};

// Get recommendation message
const getRecommendation = (total) => {
  if (total < 100) return "Low impact trip";
  if (total <= 500) return "Moderate impact trip";
  return "High impact trip";
};

export default function CarbonCalculator() {
  // Form state
  const [selectedTravel, setSelectedTravel] = useState('');
  const [distance, setDistance] = useState('');
  const [selectedAccommodation, setSelectedAccommodation] = useState('');
  const [nights, setNights] = useState('');
  const [selectedActivities, setSelectedActivities] = useState([]);
  
  // Results state
  const [result, setResult] = useState(null);

  // Calculate whenever inputs change
  useEffect(() => {
    if (selectedTravel && distance && selectedAccommodation && nights) {
      const travel = TRAVEL_OPTIONS.find(t => t.id === selectedTravel);
      const accommodation = ACCOMMODATION_OPTIONS.find(a => a.id === selectedAccommodation);
      
      const calculation = calculateCarbon(
        travel,
        accommodation,
        ACTIVITY_OPTIONS,
        parseFloat(distance) || 0,
        parseInt(nights) || 0,
        selectedActivities
      );
      
      setResult(calculation);
    } else {
      setResult(null);
    }
  }, [selectedTravel, distance, selectedAccommodation, nights, selectedActivities]);

  // Handle activity selection
  const handleActivityChange = (activityId) => {
    setSelectedActivities(prev => 
      prev.includes(activityId)
        ? prev.filter(id => id !== activityId)
        : [...prev, activityId]
    );
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white text-black">
      <h1 className="text-3xl font-bold text-center mb-8 text-green-700">
        Carbon Consumption Simulator
      </h1>
      
      {/* Travel Section */}
      <div className="mb-6 p-4 border rounded-lg">
        <h2 className="text-xl font-semibold mb-3 text-gray-700">Travel</h2>
        
        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">Transportation Method:</label>
          <select 
            value={selectedTravel} 
            onChange={(e) => setSelectedTravel(e.target.value)}
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="">Select transportation...</option>
            {TRAVEL_OPTIONS.map(option => (
              <option key={option.id} value={option.id}>
                {option.name} ({option.factor} kg CO₂/km)
              </option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Distance (km):</label>
          <input
            type="number"
            value={distance}
            onChange={(e) => setDistance(e.target.value)}
            placeholder="Enter distance in km"
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
      </div>

      {/* Accommodation Section */}
      <div className="mb-6 p-4 border rounded-lg">
        <h2 className="text-xl font-semibold mb-3 text-gray-700">Accommodation</h2>
        
        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">Accommodation Type:</label>
          <select 
            value={selectedAccommodation} 
            onChange={(e) => setSelectedAccommodation(e.target.value)}
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="">Select accommodation...</option>
            {ACCOMMODATION_OPTIONS.map(option => (
              <option key={option.id} value={option.id}>
                {option.name} ({option.factor} kg CO₂/night)
              </option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Number of Nights:</label>
          <input
            type="number"
            value={nights}
            onChange={(e) => setNights(e.target.value)}
            placeholder="Enter number of nights"
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
      </div>

      {/* Activities Section */}
      <div className="mb-6 p-4 border rounded-lg">
        <h2 className="text-xl font-semibold mb-3 text-gray-700">Activities</h2>
        <p className="text-sm text-gray-600 mb-3">Select all activities you plan to do:</p>
        
        {ACTIVITY_OPTIONS.map(activity => (
          <label key={activity.id} className="flex items-center mb-2 cursor-pointer">
            <input
              type="checkbox"
              checked={selectedActivities.includes(activity.id)}
              onChange={() => handleActivityChange(activity.id)}
              className="mr-3 h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
            />
            <span>{activity.name} ({activity.factor} kg CO₂)</span>
          </label>
        ))}
      </div>

      {/* Results Section */}
      {result && (
        <div className="p-6 bg-green-50 border-2 border-green-200 rounded-lg">
          <h2 className="text-2xl font-bold mb-4 text-green-800">Results</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="text-center p-3 bg-white rounded border">
              <div className="text-lg font-semibold text-blue-600">Travel</div>
              <div className="text-xl">{result.travel.toFixed(1)} kg CO₂</div>
            </div>
            <div className="text-center p-3 bg-white rounded border">
              <div className="text-lg font-semibold text-purple-600">Accommodation</div>
              <div className="text-xl">{result.accommodation.toFixed(1)} kg CO₂</div>
            </div>
            <div className="text-center p-3 bg-white rounded border">
              <div className="text-lg font-semibold text-orange-600">Activities</div>
              <div className="text-xl">{result.activities.toFixed(1)} kg CO₂</div>
            </div>
          </div>
          
          <div className="text-center p-4 bg-white rounded-lg border-2 border-green-300">
            <div className="text-2xl font-bold text-green-700 mb-2">
              Total: {result.total.toFixed(1)} kg CO₂
            </div>
            <div className={`text-lg font-semibold ${
              result.total < 100 ? 'text-green-600' : 
              result.total <= 500 ? 'text-yellow-600' : 'text-red-600'
            }`}>
              {getRecommendation(result.total)}
            </div>
          </div>
        </div>
      )}
      
      {!result && (
        <div className="text-center p-6 bg-gray-50 border rounded-lg">
          <p className="text-gray-600">Fill in travel and accommodation details to see your carbon footprint calculation.</p>
        </div>
      )}
    </div>
  );
}