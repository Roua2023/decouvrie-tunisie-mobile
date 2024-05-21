import React, {FC} from 'react';
import {
  View, 
  Text,
  SafeAreaView,
  Image,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';
import {translate} from '../../i18n';
import {styles} from './details-lieu-screen.style';
import { palette } from '../../theme/palette';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';

const DetailsLieuScreen: FC = () => {
  return (
    <>
    <ScrollView>
      <ImageBackground
        source={require("../../../assets/images/img1.jpeg")}
        style={{ width: "100%", height: 500 }}
      >
        <SafeAreaView>
          <View
            style={{
              paddingHorizontal: 10,
              justifyContent: "space-between",
              flexDirection: "row",
              height: "100%",
            }}
          >
            <TouchableOpacity
              style={{
                backgroundColor: palette.white,
                width: 10 * 4,
                height: 10 * 4,
                borderRadius: 10 * 2,
                justifyContent: "center",
                alignItems: "center",
                top:15,
                left:10,
              }}
            >
              <Ionicons
                name="chevron-back"
                color={palette.colorProjet1}
                size={10 * 3}
              />
            </TouchableOpacity>
            <View
              style={{
                alignItems: "flex-end",
                justifyContent: "space-between",
                paddingBottom: 10 * 8,
              }}
            >
              <TouchableOpacity
                style={{
                  backgroundColor: palette.white,
                  width: 10 * 4,
                  height: 10 * 4,
                  borderRadius: 10 * 2,
                  justifyContent: "center",
                  alignItems: "center",
                  top:15,
                  right:10,
                }}
              >
                <Ionicons
                  name="heart-outline"
                  color={palette.colorProjet1}
                  size={10 * 3}
                />
              </TouchableOpacity>
              <View>
                {/* {tour.images.map((gallery, index) => ( */}
                  <TouchableOpacity
                    style={{
                      width: 10 * 6,
                      height: 10 * 6,
                      padding: 10 / 2,
                      backgroundColor: palette.white,
                      borderRadius: 10,
                      marginBottom: 10,
                    }}
                    key={1}
                  >
                    <Image
                      source={require("../../../assets/images/img2.jpeg")}
                      style={{
                        width: "100%",
                        height: "100%",
                        borderRadius: 10,
                      }}
                    />
                    
                  </TouchableOpacity>
                {/* ))} */}
              </View>
            </View>
          </View>
        </SafeAreaView>
      </ImageBackground>
      <View
        style={{
          backgroundColor: palette.white,
          padding: 10 * 2,
          borderRadius: 10 * 3,
          bottom: 18 * 3,
        }}
      >
        <View
          style={{ flexDirection: "row", justifyContent: "space-between" }}
        >
          <Text
            style={{
              fontSize: 10 * 2,
              fontWeight: "bold",
              color: palette.black,
            }}
          >
           Musée Bardoo
          </Text>
          <View style={{ flexDirection: "row", alignItems: "flex-end" }}>
            <Text
              style={{
                fontSize: 10 * 2,
                fontWeight: "bold",
                color: palette.black,
              }}
            >
              TND 83
            </Text>
            <Text style={{color:palette.grey}}>/personne</Text>
          </View>
        </View>
        <View style={{ marginVertical: 10 * 2 }}>
          <View style={{ flexDirection: "row", marginBottom: 10 * 2 }}>
            <TouchableOpacity
              style={{ paddingVertical: 10, marginRight: 10 * 2 }}
            >
              <Text
                style={{
                  color: palette.colorProjet1,
                  fontWeight: "bold",
                  fontSize: 10 * 1.7,
                }}
              >
                Overview
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{ paddingVertical: 10, marginRight: 10 * 2 }}
            >
              <Text style={{color:palette.grey}}>Reviews</Text>
            </TouchableOpacity>
          </View>
          <View style={{ marginBottom: 10 * 2, flexDirection: "row" }}>
            <View style={{ flexDirection: "row" }}>
            <View
              style={{
                backgroundColor: "#FFFFFF",
                shadowColor: "#04031D",
                shadowOffset: { width: 0, height: 2 },
                shadowRadius: 6,
                shadowOpacity: 0.4, // Adjust the shadow opacity here
                padding: 5,
                borderRadius: 5,
                marginRight: 10,
                elevation: 3, // Set elevation for Android devices
              }}
            >
              <Ionicons
                name="time"
                size={10 * 3}
                color={palette.colorProjet1}
              />
            </View>

              <View style={{ marginRight: 10 * 2 }}>
                <Text
                  style={{
                    fontSize: 10 + 1,
                    marginBottom: 10 / 2,
                    textTransform: "uppercase",
                    color: palette.grey,
                  }}
                >
                  durée
                </Text>
                <Text style={{ fontSize: 10 * 1.6, fontWeight: "700", color: palette.black }}>
                3 hours
                </Text>
              </View>
            </View>
            <View style={{ flexDirection: "row" }}>
              <View
                style={{
                  backgroundColor: palette.white,
                  shadowColor: palette.black,
                  shadowOffset: { width: 0, height: 10 },
                  shadowRadius: 10 / 2,
                  shadowOpacity: 0.4,
                  padding: 10 / 2,
                  borderRadius: 10 / 2,
                  marginRight: 10,
                  elevation: 3, // Set elevation for Android devices

                }}
              >
                <Ionicons
                  name="star"
                  size={10 * 3}
                  color={palette.colorProjet1}
                />
              </View>
              <View style={{ marginRight: 10 * 2 }}>
                <Text
                  style={{
                    fontSize: 10 + 1,
                    marginBottom: 10 / 2,
                    textTransform: "uppercase",
                    color: palette.grey,
                  }}
                >
                  Note
                </Text>
                <Text style={{ fontSize: 10 * 1.6, fontWeight: "700", color: palette.black }}>
                3.5 sur 5
                </Text>
              </View>
            </View>
          </View>
          <View>
            <Text style={{ color: palette.grey }}>
            Le musée national du Bardo est un musée de Tunis, capitale de la Tunisie, situé dans la banlieue du Bardo. C'est l'un des plus importants musées du bassin méditerranéen et le second musée du continent africain après le musée égyptien du Caire par la richesse de ses collections.
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
    <View
      style={{ position: "absolute", bottom: 10 * 2, width: "100%" }}
    >
      <TouchableOpacity
        style={{
          backgroundColor: palette.colorProject,
          padding: 10 * 1.5,
          marginHorizontal: 10 * 1.6,
          borderRadius: 10 * 2,
          flexDirection: "row",
          justifyContent: "center",
        }}
      >
        <Text
          style={{
            color: palette.white,
            fontSize: 10 * 2,
            fontWeight: "bold",
            marginRight: 10 * 7,
            marginLeft: 10 * 7,
          }}
        >
          Direction
        </Text>
        <FontAwesome5
          name="directions"
          size={10 * 3}
          color={palette.white}
        />
      </TouchableOpacity>
    </View>
  </>
  );
};

export default DetailsLieuScreen;
