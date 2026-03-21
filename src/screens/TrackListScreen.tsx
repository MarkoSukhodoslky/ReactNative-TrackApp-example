import React, { useContext, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  FlatList,
  TouchableOpacity,
  View,
} from 'react-native';

import { Context as TrackContext } from '../context/TrackContext';
import { ListItem } from '@rneui/base';
import { useNavigation } from '@react-navigation/native';

interface ItemInterface {
  key: string;
  data: any;
}

const Item = ({ key, data }: ItemInterface) => {
  return (
    // <View style={{ backgroundColor: 'red', height: 50, width: 50 }}></View>
    <ListItem>
      <ListItem.Content>
        {/* <Text>{key}</Text> */}
        <ListItem.Title style={{ width: '80%', color: 'black' }}>
          {key}
        </ListItem.Title>
      </ListItem.Content>
      <ListItem.Chevron />
    </ListItem>
  );
};

const TrackListScreen = () => {
  const navigation = useNavigation();
  const { state, fetchTracks } = useContext(TrackContext);

  useEffect(() => {
    fetchTracks();
  }, []);

  console.log(state);
  for (var key in state) {
    if (state.hasOwnProperty(key)) {
      console.log(state[key]);
    }
  }

  return (
    <>
      {/* <NavigationEvents onWillFocus={fetchTracks} /> */}
      <FlatList
        data={Object.entries(state).map(([key, value]) => ({
          key,
          data: value,
        }))}
        keyExtractor={item => item.key}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() =>
              navigation.navigate('TrackDetail', { key: item.key })
            }
          >
            <Item key={item.key} data={item.data} />
          </TouchableOpacity>
        )}
      />
    </>
  );
};

TrackListScreen.navigationOptions = {
  title: 'Tracks',
};

const styles = StyleSheet.create({});

export default TrackListScreen;
