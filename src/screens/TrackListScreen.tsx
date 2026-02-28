import React, { useContext, useEffect } from 'react';
import { StyleSheet, Text, FlatList, TouchableOpacity } from 'react-native';

import { Context as TrackContext } from '../context/TrackContext';
import { ListItem } from '@rneui/base';

interface ItemInterface {
  key: string;
  data: any;
}

const Item = ({ key, data }: ItemInterface) => {
  return (
    <ListItem>
      <ListItem.Content>
        <ListItem.Title>{key}</ListItem.Title>
      </ListItem.Content>
      <ListItem.Chevron />
    </ListItem>
  );
};

const TrackListScreen = ({ navigation }: any) => {
  const { state, fetchTracks } = useContext(TrackContext);

  useEffect(() => {
    fetchTracks();
  }, []);

  console.log(state?.keys());

  return (
    <>
      {/* <NavigationEvents onWillFocus={fetchTracks} /> */}
      <FlatList
        data={state}
        keyExtractor={item => item.key}
        renderItem={({ item }) => {
          return (
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('TrackDetail', { key: item.key })
              }
            >
              {/* {() => {
                for (let i = 0; i < state.keys; i++) {
                  const element = array[i];
                  
                }
              }} */}
              <Item key="" />
            </TouchableOpacity>
          );
        }}
      />
    </>
  );
};

TrackListScreen.navigationOptions = {
  title: 'Tracks',
};

const styles = StyleSheet.create({});

export default TrackListScreen;
