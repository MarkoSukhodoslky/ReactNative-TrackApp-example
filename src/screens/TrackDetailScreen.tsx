import React, { useContext } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Context as TrackContext } from '../context/TrackContext';
import MapView, { Polyline } from 'react-native-maps';
import { GeolocationResponse } from '@react-native-community/geolocation';

const TrackDetailScreen = ({ navigation }: any) => {
  const { state } = useContext(TrackContext);
  const _id = navigation.getParam('_id');
  console.log(navigation.getParam('_id'));

  const track = state.find((t: { _id: any }) => t._id === _id);
  const initialCoords = track.locations[0].coords;

  return (
    <>
      <Text style={{ fontSize: 48 }}>{track.name}</Text>
      <MapView
        initialRegion={{
          longitudeDelta: 0.01,
          latitudeDelta: 0.01,
          ...initialCoords,
        }}
        style={styles.map}
        showsUserLocation={true}
      >
        <Polyline
          coordinates={track.locations.map(
            (loc: GeolocationResponse) => loc.coords,
          )}
        />
      </MapView>
    </>
  );
};

const styles = StyleSheet.create({
  map: {
    height: 300,
  },
});

export default TrackDetailScreen;
