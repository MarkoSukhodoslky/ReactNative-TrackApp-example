import { useState, useEffect } from 'react';
import Geolocation, {
  GeolocationError,
} from '@react-native-community/geolocation';

export default (shouldTrack: any, callback: any) => {
  const [err, setErr] = useState(null);

  useEffect(() => {
    let watchId: number = 0;
    const startWatching = async () => {
      try {
        Geolocation.requestAuthorization(
          () => {},
          () => {
            throw new Error('Location permission not granted');
          },
        );

        watchId = Geolocation.watchPosition(
          callback,
          (error: GeolocationError) => {
            throw new Error(`Location watch error: ${error.message}`);
          },
          { interval: 1000, useSignificantChanges: true },
        );
      } catch (e: any) {
        setErr(e);
      }
    };

    if (shouldTrack) {
      startWatching();
    } else {
      if (watchId) {
        Geolocation.clearWatch(watchId);
      }
      watchId = 0;
    }

    return () => {
      if (watchId) {
        Geolocation.clearWatch(watchId);
      }
    };
  }, [shouldTrack, callback]);

  return [err];
};
