import axios from 'axios';

const BASE_URL = 'http://localhost:3000';

export const getPlaces = () =>
  axios.get(`${BASE_URL}/places/`);
