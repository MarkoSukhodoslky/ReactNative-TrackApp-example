import { createAsyncStorage } from '@react-native-async-storage/async-storage';
import createDataContext from './createDataContext';

const storage = createAsyncStorage('trackDB');

const trackReducer = (state: any, action: { type: any; payload: any }) => {
  switch (action.type) {
    case 'fetch_tracks':
      return action.payload;
    default:
      return state;
  }
};

const fetchTracks =
  (dispatch: (arg0: { type: string; payload: any }) => void) => async () => {
    const keys = await storage.getAllKeys();
    const data = await storage.getMany(keys);

    dispatch({ type: 'fetch_tracks', payload: data });
  };
const createTrack = (dispatch: any) => async (name: any, locations: any) => {
  if (name !== '') await storage.setItem(name, JSON.stringify(locations));
  console.log(`name: ${name}, location: ${JSON.stringify(locations)}`);
};

const deleteTrack = (dispatch: any) => async (name: any) => {
  if (name !== '') await storage.removeItem(name);
};

export const { Provider, Context } = createDataContext(
  trackReducer,
  { fetchTracks, createTrack },
  [],
);
