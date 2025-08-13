const axios = require('axios');
const { GEOCODING_API_KEY } = require('../config/env');

// Get location details from coordinates
exports.reverseGeocode = async (latitude, longitude) => {
  try {
    // If no API key, return dummy data
    if (!GEOCODING_API_KEY) {
      console.warn('No geocoding API key provided. Using dummy data.');
      return {
        city: 'Unknown City',
        country: 'Unknown Country',
        countryCode: 'UN'
      };
    }
    
    const response = await axios.get(
      `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${GEOCODING_API_KEY}`
    );
    
    if (response.data.status !== 'OK') {
      throw new Error(`Geocoding API error: ${response.data.status}`);
    }
    
    // Extract location data
    const result = response.data.results[0];
    
    let city = 'Unknown City';
    let country = 'Unknown Country';
    let countryCode = 'UN';
    
    // Parse address components
    result.address_components.forEach(component => {
      if (component.types.includes('locality')) {
        city = component.long_name;
      } else if (component.types.includes('administrative_area_level_1')) {
        // State/province
        if (city === 'Unknown City') {
          city = component.long_name;
        }
      } else if (component.types.includes('country')) {
        country = component.long_name;
        countryCode = component.short_name;
      }
    });
    
    return {
      city,
      country,
      countryCode
    };
  } catch (error) {
    console.error('Error in reverse geocoding:', error);
    
    // Return dummy data on error
    return {
      city: 'Unknown City',
      country: 'Unknown Country',
      countryCode: 'UN'
    };
  }
};

// Get coordinates from address or place name
exports.geocode = async (address) => {
  try {
    // If no API key, return dummy data
    if (!GEOCODING_API_KEY) {
      console.warn('No geocoding API key provided. Using dummy data.');
      return {
        latitude: 0,
        longitude: 0
      };
    }
    
    const response = await axios.get(
      `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${GEOCODING_API_KEY}`
    );
    
    if (response.data.status !== 'OK') {
      throw new Error(`Geocoding API error: ${response.data.status}`);
    }
    
    // Extract coordinates
    const result = response.data.results[0];
    const location = result.geometry.location;
    
    return {
      latitude: location.lat,
      longitude: location.lng
    };
  } catch (error) {
    console.error('Error in geocoding:', error);
    
    // Return dummy data on error
    return {
      latitude: 0,
      longitude: 0
    };
  }
};

// Get timezone from coordinates
exports.getTimezone = async (latitude, longitude) => {
  try {
    // If no API key, return dummy data
    if (!GEOCODING_API_KEY) {
      console.warn('No geocoding API key provided. Using dummy data.');
      return {
        timeZoneId: 'UTC',
        timeZoneName: 'Coordinated Universal Time'
      };
    }
    
    const timestamp = Math.floor(Date.now() / 1000);
    
    const response = await axios.get(
      `https://maps.googleapis.com/maps/api/timezone/json?location=${latitude},${longitude}&timestamp=${timestamp}&key=${GEOCODING_API_KEY}`
    );
    
    if (response.data.status !== 'OK') {
      throw new Error(`Timezone API error: ${response.data.status}`);
    }
    
    return {
      timeZoneId: response.data.timeZoneId,
      timeZoneName: response.data.timeZoneName
    };
  } catch (error) {
    console.error('Error getting timezone:', error);
    
    // Return dummy data on error
    return {
      timeZoneId: 'UTC',
      timeZoneName: 'Coordinated Universal Time'
    };
  }
};