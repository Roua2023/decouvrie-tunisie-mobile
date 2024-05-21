import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  activeBeacon: null,
  beaconsForIOS: [],
  liveBeacons: [],
};

const beaconSlice = createSlice({
  name: 'beacon',
  initialState,
  reducers: {
    setActiveBeacon(state, action) {
      state.activeBeacon = action.payload;
      console.log("rrrrrrrrrrrrrr",action.payload);
      
    },
    setBeaconsForIOSRequest(state) {
      // Gérer la logique de récupération des balises pour iOS si nécessaire
    },
    setLiveBeacons(state, action) {
      state.liveBeacons = action.payload;
     
      console.log("mmm",action.payload);

    },
  },

});

export const { setActiveBeacon, setBeaconsForIOSRequest, setLiveBeacons } = beaconSlice.actions;

export default beaconSlice.reducer;