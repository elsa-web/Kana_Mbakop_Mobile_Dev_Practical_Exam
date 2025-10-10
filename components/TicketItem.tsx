import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

enum Status {
    CREATED = 'created',
    UNDER_ASSISTANCE = 'under assistance',
    COMPLETED = 'completed'
}

type Ticket = {
    id: string;
    title: string;
    description: string;
    status: Status;
}

interface TicketItemProps {
    ticket: Ticket;
    onUpdate?: (ticket: Ticket) => void;
    onDelete?: (ticketId: string) => void;
}

const TicketItem: React.FC<TicketItemProps> = ({ ticket, onUpdate, onDelete }) => {
    return(
        <SafeAreaView>
            <View style={styles.container}>
                <Text style={styles.title}>{ticket.title}</Text>
                <Text style={styles.description}>{ticket.description}</Text>
                <Text style={styles.status}>{ticket.status}</Text>

                <View style={styles.iconsContainer}>
                    <TouchableOpacity 
                        style={styles.iconButton}
                        onPress={() => onUpdate?.(ticket)}
                    >
                        <View style={styles.iconContainer}>
                            <Ionicons name="create-outline" size={24} color="#007AFF" />
                        </View>
                    </TouchableOpacity>
                    
                    <TouchableOpacity 
                        style={styles.iconButton}
                        onPress={() => onDelete?.(ticket.id)}
                    >
                        <View style={styles.iconContainer}>
                            <Ionicons name="trash-outline" size={24} color="#FF3B30" />
                        </View>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    )
}

export default TicketItem;

const styles = StyleSheet.create({
    container: {
        padding: 12,
        backgroundColor: '#f5f5f5',
        borderRadius: 8,
        marginBottom: 8, 
        borderWidth: 1,
        borderColor: '#ddd',
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    description: {
        marginTop: 4,
        color: '#666',
        fontSize: 14,
    },
    status: {
        marginTop: 8,
        color: '#007AFF',
        fontWeight: '600',
        fontSize: 12,
        textTransform: 'capitalize',
    },
    iconsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        marginTop: 8,
    },
    iconButton: {
        padding: 4,
    },
    iconContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        padding: 4,
    },
});