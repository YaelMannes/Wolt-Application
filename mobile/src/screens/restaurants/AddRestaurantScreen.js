import React, { useState } from "react";
import { View, Text, ScrollView, Pressable, Image, Alert, Modal } from "react-native";
import * as ImagePicker from "expo-image-picker";
import AppInput from "../../components/common/AppInput";
import AppButton from "../../components/common/AppButton";
import api_request from "../../services/api";
import styles from "./AddRestaurantScreen.styles";
import { useTheme } from "../../context/ThemeContext";
import { getStyles } from "./AddRestaurantScreen.styles";

const CUISINE_TYPES = ["Italian", "Asian", "Burger", "Mexican", "Middle Eastern", "Fast Food", "Fine Dining", "Cafe", "Pub"];
const DIETARY_OPTIONS = ["Kosher", "Vegan", "Gluten-Free", "Spicy", "Vegetarian", "Nut-Free", "Lactose-Free"];
const PHONE_PREFIXES = ["050", "052", "053", "054", "055", "056", "057", "058", "059"];
const HOURS = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0'));
const MINUTES = ["00", "15", "30", "45"];

export default function AddRestaurantScreen({ navigation, route }) {
    const { colors, isDark } = useTheme();
    const styles = getStyles(colors);
    const [name, set_name] = useState("");
    const [cuisine, set_cuisine] = useState("");
    const [address, set_address] = useState("");
    const [openTime, set_openTime] = useState("09:00");
    const [closeTime, set_closeTime] = useState("22:00");
    const [phonePrefix, set_phonePrefix] = useState("050");
    const [phoneNumber, set_phoneNumber] = useState("");
    const [lat, set_lat] = useState(0);
    const [lng, set_lng] = useState(0);
    const [image_preview, set_image_preview] = useState("");
    const [rating, set_rating] = useState(0);
    const [selected_dietary, set_selected_dietary] = useState([]);
    const [error, set_error] = useState("");
    const [is_prefix_modal_open, set_is_prefix_modal_open] = useState(false);
    const [time_modal, set_time_modal] = useState({ open: false, field: null, tempHour: "09", tempMinute: "00" });

    const pick_image = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({ allowsEditing: true, quality: 0.5, base64: true });
        if (!result.canceled) set_image_preview(`data:image/jpeg;base64,${result.assets[0].base64}`);
    };

    const { ownerId } = route.params;

    const toggle_dietary = (opt) => set_selected_dietary(prev => prev.includes(opt) ? prev.filter(o => o !== opt) : [...prev, opt]);

    const handle_submit = async () => {
      set_error("");
      
      // Validation checks
      if (!name.trim()) return set_error("Restaurant name is required.");
      if (!cuisine) return set_error("Please select a cuisine type.");
      if (!address.trim()) return set_error("Address is required.");
      if (phoneNumber.length !== 7) return set_error("Please enter a valid 7-digit phone number.");
      if (parseFloat(lat) === 0 || parseFloat(lng) === 0) return set_error("Please enter valid Geolocation.");
      if (rating === 0) return set_error("Please select a rating.");
      if (!image_preview) return set_error("Restaurant image is required.");

      // Prepare the object structure
      const restaurantData = {
          name: name,
          cuisine: cuisine,
          address: address,
          phone: `${phonePrefix}${phoneNumber}`,
          openingHours: `${openTime} - ${closeTime}`,
          categories: selected_dietary,
          rating: rating,
          geolocation: { 
              lat: parseFloat(lat), 
              lng: parseFloat(lng) 
          },
          imageUrl: image_preview,
          ownerId: ownerId
      };

      try {
          // Send data to the server
          await api_request('/restaurants', {
              method: 'POST',
              body: JSON.stringify(restaurantData)
          });

          // Success handling
          Alert.alert("Success", "Restaurant Created successfully!");
          navigation.goBack();
      } catch (err) {

          // Error handling
          set_error(err.message || "Failed to save to database. Please try again.");
      }
  };

    return (
        <ScrollView contentContainerStyle={[styles.container, { backgroundColor: colors.background }]}>
            <Text style={[styles.title, { color: colors.text }]}>Add New Restaurant</Text>
            <View style={[styles.form_card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <View style={styles.image_box}>
                    <Pressable onPress={pick_image}>{image_preview ? <Image source={{ uri: image_preview }} style={styles.image} /> : <View style={styles.empty_image}><Text style={styles.empty_image_text}>+</Text></View>}</Pressable>
                </View>

                <AppInput 
    key={isDark ? "dark" : "light"} 
    placeholder="Name" 
    value={name} 
    onChangeText={set_name} 
/>
                <Text style={[styles.input_label, { color: colors.text }]}>Cuisine Type</Text>
                <View style={styles.selection_container}>
                    {CUISINE_TYPES.map(type => (
                        <Pressable 
                            key={type} 
                            style={[
                                styles.selection_button, 
                                { backgroundColor: colors.surface, borderColor: cuisine === type ? colors.primary : colors.border },
                                cuisine === type && styles.selection_button_active
                            ]} 
                            onPress={() => set_cuisine(type)}
                        >
                            <Text style={[
                                styles.selection_button_text, 
                                { color: colors.text },
                                cuisine === type && styles.selection_button_text_active
                            ]}>{type}</Text>
                        </Pressable>
                    ))}
                </View>

                <AppInput placeholder="Address" value={address} onChangeText={set_address} />
                
                <Text style={styles.input_label}>Phone Number</Text>
                <View style={styles.phone_row}>
                    <Pressable 
                        style={[styles.prefix_button, { padding: 10, borderWidth: 1, borderColor: colors.border, borderRadius: 5 }]} 
                        onPress={() => set_is_prefix_modal_open(true)}
                        hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}
                    >
                        <Text style={{ color: colors.text }}>{phonePrefix} ▼</Text>
                    </Pressable>
                    
                    <View style={{flex: 1, marginLeft: 10}}>
                        <AppInput 
                            placeholder="XXXXXXX" 
                            value={phoneNumber} 
                            onChangeText={(v) => set_phoneNumber(v.replace(/\D/g, "").slice(0, 7))} 
                            keyboardType="number-pad" 
                        />
                    </View>
                </View>

                <Text style={styles.input_label}>Opening Hours</Text>
                <View style={styles.row}>
                    <Pressable 
                        style={styles.col} 
                        onPress={() => set_time_modal({ open: true, field: 'open', tempHour: "09", tempMinute: "00" })}
                        hitSlop={{top: 20, bottom: 20, left: 20, right: 20}}
                    >
                        <View pointerEvents="none">
                            <AppInput editable={false} value={openTime} />
                        </View>
                    </Pressable>
                    
                    <Pressable 
                        style={styles.col} 
                        onPress={() => set_time_modal({ open: true, field: 'close', tempHour: "22", tempMinute: "00" })}
                        hitSlop={{top: 20, bottom: 20, left: 20, right: 20}}
                    >
                        <View pointerEvents="none">
                            <AppInput editable={false} value={closeTime} />
                        </View>
                    </Pressable>
                </View>

                <Text style={[styles.input_label, { color: colors.text }]}>Dietary Options</Text>
                <View style={styles.selection_container}>
                    {DIETARY_OPTIONS.map(opt => (
                        <Pressable 
                            key={opt} 
                            style={[styles.selection_button, selected_dietary.includes(opt) && styles.dietary_button_active]} 
                            onPress={() => toggle_dietary(opt)}
                        >
                            <Text style={selected_dietary.includes(opt) ? styles.dietary_button_text_active : styles.selection_button_text}>
                                {opt}
                            </Text>
                        </Pressable>
                    ))}
                </View>

                <Text style={[styles.input_label, { color: colors.text }]}>Rating</Text>
                <View style={{flexDirection:'row', justifyContent:'center', marginVertical:10}}>
                    {[1,2,3,4,5].map(s => <Text key={s} style={{fontSize: 40, color: s <= rating ? colors.accent : colors.border}} onPress={() => set_rating(s)}>★</Text>)}
                </View>

                <Text style={[styles.input_label, { color: colors.text }]}>Geolocation</Text>
                <View style={styles.location_row}>
                    <View style={styles.location_box}>
                        <AppInput style={styles.location_input} placeholder="Lat" value={lat.toString()} onChangeText={(v) => set_lat(parseFloat(v) || 0)} keyboardType="numeric" />
                        <View style={styles.inline_arrows}>
                            <Pressable onPress={() => set_lat(p => parseFloat((p + 1).toFixed(4)))}>
                                <Text style={styles.arrow_text}>▲</Text>
                            </Pressable>
                            <View style={styles.divider} />
                            <Pressable onPress={() => set_lat(p => parseFloat((p - 1).toFixed(4)))}>
                                <Text style={styles.arrow_text}>▼</Text>
                            </Pressable>
                        </View>
                    </View>
                    <View style={styles.location_box}>
                        <AppInput style={styles.location_input} placeholder="Lng" value={lng.toString()} onChangeText={(v) => set_lng(parseFloat(v) || 0)} keyboardType="numeric" />
                        <View style={styles.inline_arrows}>
                            <Pressable onPress={() => set_lng(p => parseFloat((p + 1).toFixed(4)))}>
                                <Text style={styles.arrow_text}>▲</Text>
                            </Pressable>
                            <View style={styles.divider} />
                            <Pressable onPress={() => set_lng(p => parseFloat((p - 1).toFixed(4)))}>
                                <Text style={styles.arrow_text}>▼</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>

                {error ? <Text style={styles.error}>{error}</Text> : null}
                <AppButton title="Save Restaurant" onPress={handle_submit} />
                <AppButton title="Cancel" variant="secondary" onPress={() => navigation.goBack()} />
            </View>

            {/* Prefix Modal */}
            <Modal visible={is_prefix_modal_open} transparent animationType="slide">
                <Pressable style={styles.modal_overlay} onPress={() => set_is_prefix_modal_open(false)}>
                    <View style={[styles.prefix_modal, { backgroundColor: colors.surface, padding: 20, borderRadius: 10, width: '80%', maxHeight: '60%' }]}>
                        <ScrollView>
                            {PHONE_PREFIXES.map(p => (
                                <Pressable 
                                    key={p} 
                                    onPress={() => {
                                        set_phonePrefix(p); 
                                        set_is_prefix_modal_open(false);
                                    }}
                                    style={{ paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: colors.border }}
                                >
                                    <Text style={{ fontSize: 18, textAlign: 'center', color: colors.text }}>{p}</Text>
                                </Pressable>
                            ))}
                        </ScrollView>
                    </View>
                </Pressable>
            </Modal>

            {/* Time Scroll Modal */}
            <Modal visible={time_modal.open} transparent animationType="fade">
    <Pressable style={styles.modal_overlay} onPress={() => set_time_modal({ open: false, field: null })}>
        {/* שימוש ב-styles.time_modal שמשתמש ב-colors.surface */}
        <View style={[styles.time_modal, { backgroundColor: colors.surface }]}>
            <ScrollView>
                {HOURS.map(h => (
                    <Pressable key={h} onPress={() => set_time_modal(prev => ({...prev, tempHour: h}))}>
                        <Text style={{ padding: 10, fontWeight: time_modal.tempHour === h ? 'bold' : 'normal', color: colors.text }}>
                            {h}
                        </Text>
                    </Pressable>
                ))}
            </ScrollView>
            <ScrollView>
                {MINUTES.map(m => (
                    <Pressable key={m} onPress={() => {
                        time_modal.field === 'open' ? set_openTime(`${time_modal.tempHour}:${m}`) : set_closeTime(`${time_modal.tempHour}:${m}`); 
                        set_time_modal({open: false, field: null})
                    }}>
                        <Text style={{ padding: 10, color: colors.text }}>{m}</Text>
                    </Pressable>
                ))}
            </ScrollView>
        </View>
    </Pressable>
</Modal>
        </ScrollView>
    );
}