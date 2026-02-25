import createDataContext from './createDataContext';

const locationReducer = (
  state: { locations: any },
  action: { type: any; payload: any },
) => {
  switch (action.type) {
    case 'add_current_location':
      return { ...state, currentLocation: action.payload };
    case 'start_recording':
      return { ...state, recording: true };
    case 'stop_recording':
      return { ...state, recording: false };
    case 'add_location':
      return { ...state, locations: [...state.locations, action.payload] };
    case 'change_name':
      return { ...state, name: action.payload };
    case 'reset':
      return { ...state, name: '', locations: [] };
    default:
      return state;
  }
};

const changeName =
  (dispatch: (arg0: { type: string; payload: any }) => void) => (name: any) => {
    dispatch({ type: 'change_name', payload: name });
  };
const startRecording = (dispatch: (arg0: { type: string }) => void) => () => {
  dispatch({ type: 'start_recording' });
};
const stopRecording = (dispatch: (arg0: { type: string }) => void) => () => {
  dispatch({ type: 'stop_recording' });
};
const addLocation =
  (dispatch: (arg0: { type: string; payload: any }) => void) =>
  (location: any, recording: any) => {
    console.log('adding location');
    dispatch({ type: 'add_current_location', payload: location });
    if (recording) {
      dispatch({ type: 'add_location', payload: location });
    }
  };
const reset = (dispatch: (arg0: { type: string }) => void) => () => {
  dispatch({ type: 'reset' });
};

export const { Context, Provider } = createDataContext(
  locationReducer,
  { startRecording, stopRecording, addLocation, changeName, reset },
  { name: '', recording: false, locations: [], currentLocation: null },
);
