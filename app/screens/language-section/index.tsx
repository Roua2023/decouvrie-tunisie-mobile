import React, { FC, useCallback, useEffect, useReducer, useState } from 'react';
import { 
    Text,
    View,
    SafeAreaView,
    Image,
    ScrollView,
    TouchableOpacity,
    Dimensions,
    KeyboardAvoidingView,
    Platform,
    TextInput,
} from 'react-native';

import { styles } from './language-section.style';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import i18n from '../../i18n/i18n';
import i18nInst from '../../i18n/i18n';
import { translate } from '../../i18n';
import Header from '../../components/header';
import { palette } from '../../theme/palette';
import FontAwesome from 'react-native-vector-icons/FontAwesome';


const Language: FC = () => {
    const navigation = useNavigation<any>();
    // tableau de 12 languge
    const [taskItems, setLanguages] = useState([
        // { nom: "Default", native: "Default", flag: "🌍", code: "" },
        { nom: "Par Défaut", native: "Default", flag: "🌍", code: "" },
        { nom: "Arabic", native: "عربي", flag: "🇸🇦", code: "ar" },
        { nom: "English", native: "English", flag: "🇺🇸", code: "en" },
        { nom: "French", native: "Français", flag: "🇫🇷", code: "fr" },
        { nom: "Spanish", native: "Español", flag: "🇪🇸", code: "es" },
        { nom: "Turkish", native: "Türkçe", flag: "🇹🇷", code: "tr" },
        { nom: "Russian", native: "Русский", flag: "🇷🇺", code: "ru" },
        { nom: "Italian", native: "Italiano", flag: "🇮🇹", code: "it" },
        { nom: "Japanese", native: "日本語", flag: "🇯🇵", code: "ja" },
        { nom: "Chinese (Traditional)", native: "中文繁體", flag: "🇨🇳", code: "zh-TW" },
        { nom: "German", native: "Deutsch", flag: "🇩🇪", code: "de" },
        { nom: "Hindi", native: "हिन्दी", flag: "🇮🇳", code: "hi" },
        { nom: "", native: "", flag: "", code: "" }
    ]);

    const [searchText, setSearchText] = useState('');
    const [selectedLanguageIndex, setSelectedLanguageIndex] = useState(0);

    const [, forceUpdate] = useReducer(x => x + 1, 0);

    //changer selon language selectionner
    const handleLanguageSelection = async (index: number) => {
        if (selectedLanguageIndex !== index) {
            setSelectedLanguageIndex(index);
            try {
                const selectedLangCode = taskItems[index].code;
                await AsyncStorage.removeItem('languageStorage'); // Remove old language
                await AsyncStorage.setItem('languageStorage', selectedLangCode); // Set new language
                i18n.locale = selectedLangCode;
                console.log("Set to storage ", selectedLangCode);
                forceUpdate(); // Force re-render
            } catch (error) {
                console.error('Error setting user language:', error);
            }
        }
    };

    //default langue selected
    const fetchDefaultLanguage = useCallback(async () => {
        try {
            const storedLang = await AsyncStorage.getItem('languageStorage');
            console.log("Stored Language: ", storedLang);
            if (storedLang) {
                const defaultLangIndex = taskItems.findIndex(item => item.code === storedLang);
                setSelectedLanguageIndex(defaultLangIndex);
                i18n.locale = storedLang;
            } else {
                setSelectedLanguageIndex(0); // Default
                i18n.locale = i18nInst.locale;
            }
            forceUpdate();
        } catch (error) {
            console.error('Error fetching default language:', error);
        }
    }, [taskItems]);

    useEffect(() => {
        fetchDefaultLanguage();
    }, [fetchDefaultLanguage]);

    useEffect(() => {
        if (selectedLanguageIndex !== -1) {
            i18n.locale = taskItems[selectedLanguageIndex].code || i18nInst.locale;
            forceUpdate();
        }
    }, [selectedLanguageIndex]);

    console.log('Current language:', i18n.locale, ' / Translated app name:', translate('appName'));

    const filteredItems = taskItems.filter(item =>
        item.nom.toLowerCase().includes(searchText.toLowerCase())
    );

    return (
        <View style={styles.container}>
            <Header/>
            <ScrollView
                contentContainerStyle={{ flexGrow: 1 }}
                keyboardShouldPersistTaps='handled'
            >
                <View style={styles.tasksWrapper}>
                    <Text style={styles.sectionSousTitle}>
                        {translate('sousTitre')}
                    </Text>
                    <View style={styles.items}>
                        {filteredItems.map((item, index) => (
                            <TouchableOpacity 
                                key={index} 
                                onPress={() => handleLanguageSelection(index)}
                                style={[
                                    styles.item,
                                    { borderColor: selectedLanguageIndex === index ? palette.colorProjet1 : 'black' }
                                ]}
                            >
                                <View style={styles.itemLeft}>
                                    <View style={styles.square}>
                                        <Text style={styles.flag}>{item.flag}</Text>
                                    </View>
                                    <Text style={styles.itemText}>{item.nom}</Text>
                                </View>
                                <Image
                                    source={selectedLanguageIndex === index ? require('../../../assets/radio/selected.png') : require('../../../assets/radio/non_selected.png')}
                                    style={[styles.icon, selectedLanguageIndex === index && { tintColor: palette.colorProjet1 }]}
                                />
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            </ScrollView>
            <KeyboardAvoidingView 
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={styles.writeTaskWrapper}
            >

                <TouchableOpacity
                    onPress={() => navigation.navigate("Home")}
                    style={{
                    backgroundColor: palette.colorProject,
                    padding: 10 * 1.8,
                    marginHorizontal: 10 * 1.6,
                    borderRadius: 10 * 2,
                    flexDirection: "row",
                    justifyContent: "center",
                    width:'95%',
                    }}

                >
                    <Text
                    style={{
                        color: palette.white,
                        fontSize: 10 * 2,
                        fontWeight: "bold",
                        marginRight: 7 * 7,
                        marginLeft: 7 * 7,
                    }}
                    >
                        Valider
                    </Text>
                    <FontAwesome
                    name="language"
                    size={10 * 3}
                    color={palette.white}
                    />
                </TouchableOpacity>
            </KeyboardAvoidingView>
        </View>
    );
}

export default Language;
