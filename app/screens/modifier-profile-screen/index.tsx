import React, { FC, useState } from 'react';
import { Image, Modal, SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import DatePicker from "react-native-modern-datepicker";
import { palette } from '../../theme/palette';
import { useNavigation } from '@react-navigation/native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { launchImageLibrary } from 'react-native-image-picker';
import { useDispatch } from 'react-redux'; // Assuming you use react-redux
import { handleUploadImage } from '../../redux/slices/profil.slice'; // Assuming this is your slice

const ModifierProfile: FC = () => {
  const navigation = useNavigation<any>();
  const [selectedImage, setSelectedImage] = useState('https://i.ibb.co/W29btXp/profile.jpg');
  const [name, setName] = useState("Melissa Peters");
  const [email, setEmail] = useState("metperters@gmail.com");
  const [password, setPassword] = useState("randompassword");
  const [country, setCountry] = useState("Nigeria");

  const [openStartDatePicker, setOpenStartDatePicker] = useState(false);
  const today = new Date();

  const dispatch = useDispatch();

  const [selectedStartDate, setSelectedStartDate] = useState("01/01/1990");
  const [startedDate, setStartedDate] = useState("12/12/2023");

  const handleChangeStartDate = (propDate: any) => {
    setStartedDate(propDate);
  };

  const handleOnPressStartDate = () => {
    setOpenStartDatePicker(!openStartDatePicker);
  };

//   const handleFileUpload = () => {
//     launchImageLibrary({ mediaType: 'photo' }, async (response) => {
//       if (response.didCancel) {
//         console.log('User cancelled image picker');
//       } else if (response.errorMessage) {
//         console.log('ImagePicker Error: ', response.errorMessage);
//       } else {
//         const asset = response.assets![0];
//         const data = new FormData();
//         data.append('file', {
//           uri: asset.uri,
//           name: asset.fileName,
//         });

//         // Log the FormData object to see its structure
//         for (let [key, value] of data) {
//           console.log(`${key}: ${value}`);
//         }

//         // Dispatch the action to upload the image
//         const res = await dispatch(handleUploadImage(data));
//         if (res.payload) {
//           setSelectedImage(res.payload.url); // Assuming the response contains the URL in res.payload.url
//         }
//       }
//     });
//   };

  function renderDatePicker() {
    return (
      <Modal
        animationType="slide"
        transparent={true}
        visible={openStartDatePicker}
      >
        <View
          style={{
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <View
            style={{
              margin: 20,
              backgroundColor: palette.primary,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 20,
              padding: 35,
              width: "90%",
              shadowColor: "#000",
              shadowOffset: {
                width: 0,
                height: 2,
              },
              shadowOpacity: 0.25,
              shadowRadius: 4,
              elevation: 5,
            }}
          >
            <DatePicker
              mode="calendar"
              selected={startedDate}
              onSelectedChange={(date) => setSelectedStartDate(date)}
              options={{
                backgroundColor: palette.primary,
                textHeaderColor: "#469ab6",
                textDefaultColor: palette.white,
                selectedTextColor: palette.white,
                mainColor: "#469ab6",
                textSecondaryColor: palette.white,
                borderColor: "rgba(122,146,165,0.1)",
              }}
            />
            <TouchableOpacity onPress={handleOnPressStartDate}>
              <Text style={{ color: palette.white }}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    );
  }

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: palette.white,
        paddingHorizontal: 22,
      }}
    >
      <View
        style={{
          marginHorizontal: 15,
          marginTop: 18,
          flexDirection: "row",
          justifyContent: "center",
        }}
      >
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{
            position: "absolute",
            left: 0,
          }}
        >
          <MaterialIcons
            name="keyboard-arrow-left"
            size={24}
            color={palette.black}
          />
        </TouchableOpacity>
        <Text style={{ color: palette.black, fontSize: 24 }}>Edit Profile</Text>
      </View>
      <ScrollView>
        <View
          style={{
            alignItems: "center",
            marginVertical: 22,
          }}
        >
          <TouchableOpacity 
          //onPress={handleFileUpload}
          >
            {/* <Image
              source={{ uri: selectedImage }}
              style={{
                height: 170,
                width: 170,
                borderRadius: 85,
                borderWidth: 2,
                borderColor: palette.primary,
              }}
            /> */}
            <View
              style={{
                position: "absolute",
                bottom: 0,
                right: 10,
                zIndex: 9999,
              }}
            >
              <MaterialIcons
                name="photo-camera"
                size={32}
                color={palette.primary}
              />
            </View>
          </TouchableOpacity>
        </View>
        <View>
          <View
            style={{
              flexDirection: "column",
              marginBottom: 6,
            }}
          >
            <Text style={{ color: palette.black }}>Name</Text>
            <View
              style={{
                height: 44,
                width: "100%",
                borderColor: palette.darkGrey,
                borderWidth: 1,
                borderRadius: 4,
                marginVertical: 6,
                justifyContent: "center",
                paddingLeft: 8,
              }}
            >
              <TextInput
                value={name}
                onChangeText={(value) => setName(value)}
                editable={true}
              />
            </View>
          </View>
          <View
            style={{
              flexDirection: "column",
              marginBottom: 6,
            }}
          >
            <Text style={{ color: palette.black }}>Email</Text>
            <View
              style={{
                height: 44,
                width: "100%",
                borderColor: palette.darkGrey,
                borderWidth: 1,
                borderRadius: 4,
                marginVertical: 6,
                justifyContent: "center",
                paddingLeft: 8,
              }}
            >
              <TextInput
                value={email}
                onChangeText={(value) => setEmail(value)}
                editable={true}
              />
            </View>
          </View>
          <View
            style={{
              flexDirection: "column",
              marginBottom: 6,
            }}
          >
            <Text style={{ color: palette.black }}>Password</Text>
            <View
              style={{
                height: 44,
                width: "100%",
                borderColor: palette.darkGrey,
                borderWidth: 1,
                borderRadius: 4,
                marginVertical: 6,
                justifyContent: "center",
                paddingLeft: 8,
              }}
            >
              <TextInput
                value={password}
                onChangeText={(value) => setPassword(value)}
                editable={true}
                secureTextEntry
              />
            </View>
          </View>
          <View
            style={{
              flexDirection: "column",
              marginBottom: 6,
            }}
          >
            <Text style={{ color: palette.black }}>Date or Birth</Text>
            <TouchableOpacity
              onPress={handleOnPressStartDate}
              style={{
                height: 44,
                width: "100%",
                borderColor: palette.darkGrey,
                borderWidth: 1,
                borderRadius: 4,
                marginVertical: 6,
                justifyContent: "center",
                paddingLeft: 8,
              }}
            >
              <Text>{selectedStartDate}</Text>
            </TouchableOpacity>
          </View>
        </View>
        <View
          style={{
            flexDirection: "column",
            marginBottom: 6,
          }}
        >
          <Text style={{ color: palette.black }}>Country</Text>
          <View
            style={{
              height: 44,
              width: "100%",
              borderColor: palette.darkGrey,
              borderWidth: 1,
              borderRadius: 4,
              marginVertical: 6,
              justifyContent: "center",
              paddingLeft: 8,
            }}
          >
            <TextInput
              value={country}
              onChangeText={(value) => setCountry(value)}
              editable={true}
            />
          </View>
        </View>
        <TouchableOpacity
          style={{
            backgroundColor: palette.primary,
            height: 44,
            borderRadius: 6,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Text
            style={{
              color: palette.white,
            }}
          >
            Save Change
          </Text>
        </TouchableOpacity>
        {renderDatePicker()}
      </ScrollView>
    </SafeAreaView>
  );
};

export default ModifierProfile;
