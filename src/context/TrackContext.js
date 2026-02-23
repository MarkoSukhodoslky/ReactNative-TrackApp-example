import createDataContext from './createDataContext';

const trackReducer = (state, action) => {
  switch (action.type) {
    case 'fetch_tracks':
      return action.payload;
    default:
      return state;
  }
};

const fetchTracks = dispatch => async () => {
  // const response = await trackerApi.get('/tracks');
  const response = { data: '' };
  dispatch({ type: 'fetch_tracks', payload: response.data });
};
const createTrack = dispatch => async (name, locations) => {
  // await trackerApi.post('/tracks', { name, locations });
  console.log('hi');
};

export const { Provider, Context } = createDataContext(
  trackReducer,
  { fetchTracks, createTrack },
  [],
);
