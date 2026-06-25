import { colors } from "../styles/theme";

const styles = {
    screen_options: {
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: "#009de0",
        tabBarInactiveTintColor: "#c0c0c0",
        
        tabBarStyle: {
            backgroundColor: "#ffffff",
            borderTopWidth: 0,
            height: 70,
            marginHorizontal: 20,
            marginBottom: 25,
            borderRadius: 35,
            
            boxShadow: "0px 10px 20px rgba(0, 0, 0, 0.1)",
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 10 },
            shadowOpacity: 0.1,
            shadowRadius: 20,
            elevation: 10,
            
            position: 'absolute',
        },

        tabBarItemStyle: {
            height: 70,
            justifyContent: 'center',
            alignItems: 'center',
            paddingTop: 5, 
        }
    }
};

export default styles;
