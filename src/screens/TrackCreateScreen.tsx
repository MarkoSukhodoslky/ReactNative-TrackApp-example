import '../_mockLocation';
import React, { useContext, useCallback } from 'react';
import { StyleSheet, Text } from 'react-native';
import Map from '../components/Map';
import { Context as LocationContext } from '../context/LocationContext';
import useLocation from '../hooks/useLocation';
import TrackForm from '../components/TrackForm';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GeolocationResponse } from '@react-native-community/geolocation';

const TrackCreateScreen = ({ isFocused }: any) => {
  const {
    state: { recording },
    addLocation,
  } = useContext(LocationContext);

  const callback = useCallback(
    (location: GeolocationResponse) => {
      addLocation(location, recording);
    },
    [recording],
  );
  const [err] = useLocation(isFocused || recording, callback);

  return (
    <SafeAreaView>
      <Text>Create a Track</Text>
      <Map />
      {err && <Text>Please enable location services</Text>}
      <TrackForm />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({});

export default TrackCreateScreen;
