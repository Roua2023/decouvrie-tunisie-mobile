import React, { FC, useEffect, useRef } from 'react';
import { View, Dimensions, Button } from 'react-native';
import { createOpenLink } from 'react-native-open-maps';
import openMap from 'react-native-open-maps';

const ItineraireScreen: FC = () => {

  function _goToYosemite() {
    openMap({ latitude: 37.865101, longitude: -119.538330 });
  }
  
 
          return (
            <Button
            color={'#bdc3c7'}
            onPress={_goToYosemite}
            title="Click To Open Maps 🗺" />
          );
}

export default ItineraireScreen;
