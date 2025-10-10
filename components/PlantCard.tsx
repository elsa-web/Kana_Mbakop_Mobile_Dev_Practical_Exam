import { Ionicons } from '@expo/vector-icons';
import { Dimensions, ImageBackground, StyleSheet, Text, View } from 'react-native';


const PlantCard = () => {
    return(
        <View>
            <ImageBackground source={{ uri: 'https://images.unsplash.com/photo-1566218246241-934ad8b38ea6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dG9tYXRvJTIwZ3JlZW5ob3VzZXxlbnwwfHwwfHx8MA%3D%3D' }}
        style={styles.cardContainer}
        imageStyle={{ borderRadius: 15, opacity: 0.7 }} blurRadius={2.5}> 
            <Text style = {styles.cardText}>Tomato GreenHouse</Text>
            <View style={styles.Icons}>
            <View style={styles.iconContainer}>
                <Ionicons name="thermometer" size={32} color="#013237" />
            </View>
            <View style={styles.iconContainer}>
                <Ionicons name="water" size={32} color="#013237" />
            </View>
            <View style={styles.iconContainer}>
                <Ionicons name="leaf" size={32} color="#013237" />
            </View>
            </View>

            <View style = {styles.textContainer}>
            <Text style={styles.textIcon}>25°C{'\n'}Temperature</Text>
            <Text style={styles.textIcon}>60% Humidity</Text>
            <Text style={styles.textIcon}>45% Soil Moisture</Text>
            </View>

        </ImageBackground>
        </View>
    )
}

export default PlantCard

const deviceWidth = Math.round(Dimensions.get('window').width)
const styles = StyleSheet.create({
    cardContainer:{
        width: deviceWidth,
        height: 200,
        
        
        
    },
    cardText: {
        paddingLeft: 20,
        color: 'black',
        fontSize: 23,
        opacity: 50
    },
    iconContainer :{
        backgroundColor: '#beee12ff',
        borderRadius: 30,
        width: 50,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 100,
        marginLeft: 4
        
    },
    Icons:{
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    textContainer:{
        flexDirection: 'row',
        justifyContent: 'space-between',
       
    },
    textIcon:{
        fontWeight: '600',
        color: 'black',
        fontSize: 14.5,
        textAlign: 'center'
    }
})