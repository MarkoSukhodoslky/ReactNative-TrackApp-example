import createDataContext from './createDataContext';

const trackReducer = (state: any, action: { type: any; payload: any }) => {
  switch (action.type) {
    case 'fetch_tracks':
      return action.payload;
    default:
      return state;
  }
};

const fetchTracks =
  (dispatch: (arg0: { type: string; payload: string }) => void) => async () => {
    // const response = await trackerApi.get('/tracks');
    const response = { data: '' };
    dispatch({ type: 'fetch_tracks', payload: response.data });
  };
const createTrack = (dispatch: any) => async (name: any, locations: any) => {
  // await trackerApi.post('/tracks', { name, locations });
  console.log(`name: ${name}, location: ${JSON.stringify(locations)}`);
};

export const { Provider, Context } = createDataContext(
  trackReducer,
  { fetchTracks, createTrack },
  [],
);
