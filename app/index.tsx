import React, { useState } from 'react';
import { Alert, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { FlatList, GestureHandlerRootView, TextInput } from 'react-native-gesture-handler';
import { SafeAreaView } from 'react-native-safe-area-context';

// Custom import 
import TicketItem from '../components/TicketItem';

// Move type definitions outside component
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

export default function App() {
    const [tickets, setTickets] = useState<Ticket[]>([
        {
            id: '1',
            title: 'Fix the Interface',
            description: 'Users cannot view the interface',
            status: Status.CREATED
        },
        {
            id: '2',
            title: 'Update documentation',
            description: 'Add API examples to docs',
            status: Status.UNDER_ASSISTANCE
        },
        {
            id: '3',
            title: 'Error 404',
            description: 'One of the pages can not be accessed',
            status: Status.COMPLETED
        }
    ]);
    const [modalVisible, setModalVisible] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [editingTicketId, setEditingTicketId] = useState<string | null>(null);
    
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    const AddTicket = () => {
        if (title.trim() === '' || description.trim() === '') {
            Alert.alert('Invalid Input', 'Please fill in both title and description fields.');
            return;
        }
        
        const newTicket: Ticket = {
            id: Date.now().toString(), 
            title: title.trim(),
            description: description.trim(),
            status: Status.CREATED
        };
        
        console.log("Ticket created:", newTicket); 
        setTickets([...tickets, newTicket]);
        closeModal();
    }

    const UpdateTicket = () => {
        if (title.trim() === '' || description.trim() === '') {
            Alert.alert('Invalid Input', 'Please fill in both title and description fields.');
            return;
        }

        setTickets(tickets.map(ticket => 
            ticket.id === editingTicketId 
                ? { ...ticket, title: title.trim(), description: description.trim() }
                : ticket
        ));
        
        closeModal();
    }

    const DeleteTicket = (ticketId: string) => {
        Alert.alert(
            'Delete Ticket',
            'Are you sure you want to delete this ticket?',
            [
                {
                    text: 'Cancel',
                    style: 'cancel'
                },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: () => {
                        setTickets(tickets.filter(ticket => ticket.id !== ticketId));
                    }
                }
            ]
        );
    }

    const openEditModal = (ticket: Ticket) => {
        setTitle(ticket.title);
        setDescription(ticket.description);
        setEditingTicketId(ticket.id);
        setIsEditMode(true);
        setModalVisible(true);
    }

    const openAddModal = () => {
        setTitle('');
        setDescription('');
        setIsEditMode(false);
        setEditingTicketId(null);
        setModalVisible(true);
    }

    const closeModal = () => {
        setModalVisible(false);
        setIsEditMode(false);
        setEditingTicketId(null);
        setTitle('');
        setDescription('');
    }

    return (
        <GestureHandlerRootView style={styles.container}>
            <SafeAreaView style={styles.container}>
                <View style={styles.content}>
                    {/* Header */}
                    <View style={styles.header}>
                        <Text style={styles.title}>Ticket Tracker</Text>
                        <Text style={styles.subtitle}>Manage your support tickets</Text>
                    </View>

                    {/* Add Button */}
                    <TouchableOpacity 
                        style={styles.addButton} 
                        onPress={openAddModal}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.addButtonText}>+ Add New Ticket</Text>
                    </TouchableOpacity>
                    
                    {/* Tickets List */}
                    {tickets.length === 0 ? (
                        <View style={styles.emptyState}>
                            <Text style={styles.emptyIcon}>📋</Text>
                            <Text style={styles.emptyTitle}>No tickets yet</Text>
                            <Text style={styles.emptySubtitle}>Add your first ticket to get started!</Text>
                        </View>
                    ) : 
                    (
                        <FlatList
                            data={tickets}
                            keyExtractor={(item) => item.id}
                            renderItem={({ item }) => (
                                <TicketItem 
                                    ticket={item}
                                    onUpdate={openEditModal}
                                    onDelete={DeleteTicket}
                                />
                            )}
                            contentContainerStyle={styles.listContent}
                            showsVerticalScrollIndicator={false}
                        />
                    )}
                </View>

                {/* Modal */}
                <Modal
                    visible={modalVisible}
                    animationType="slide" 
                    transparent={true} 
                    onRequestClose={closeModal} 
                >
                    <View style={styles.modalOverlay}>
                        <View style={styles.modalContent}>
                            <Text style={styles.modalTitle}>
                                {isEditMode ? '✏️ Edit Ticket' : '➕ New Ticket'}
                            </Text>
                            
                            <View style={styles.inputContainer}>
                                <Text style={styles.inputLabel}>Title</Text>
                                <TextInput
                                    style={styles.input}
                                    placeholder='Enter ticket title'
                                    placeholderTextColor='#999'
                                    value={title}
                                    onChangeText={setTitle}
                                />
                            </View>

                            <View style={styles.inputContainer}>
                                <Text style={styles.inputLabel}>Description</Text>
                                <TextInput
                                    style={[styles.input, styles.textArea]}
                                    placeholder='Enter ticket description'
                                    placeholderTextColor='#999'
                                    value={description}
                                    onChangeText={setDescription}
                                    multiline
                                    numberOfLines={4}
                                    textAlignVertical="top"
                                />
                            </View>

                            <View style={styles.modalButtonView}>
                                <TouchableOpacity 
                                    style={styles.cancelButton} 
                                    onPress={closeModal}
                                    activeOpacity={0.8}
                                >
                                    <Text style={styles.cancelButtonText}>Cancel</Text>
                                </TouchableOpacity>

                                <TouchableOpacity 
                                    style={styles.submitButton} 
                                    onPress={isEditMode ? UpdateTicket : AddTicket}
                                    activeOpacity={0.8}
                                >
                                    <Text style={styles.submitButtonText}>
                                        {isEditMode ? 'Update' : 'Create'}
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </Modal>
            </SafeAreaView>
        </GestureHandlerRootView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    content: {
        flex: 1,
        padding: 20,
    },
    header: {
        marginBottom: 24,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#1a1a1a',
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
    },
    addButton: {
        backgroundColor: '#007AFF',
        padding: 16,
        borderRadius: 12,
        marginBottom: 20,
        shadowColor: '#007AFF',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    addButtonText: {
        color: '#fff',
        textAlign: 'center',
        fontWeight: '700',
        fontSize: 16,
    },
    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
    },
    emptyIcon: {
        fontSize: 64,
        marginBottom: 16,
    },
    emptyTitle: {
        fontSize: 20,
        fontWeight: '600',
        color: '#1a1a1a',
        marginBottom: 8,
    },
    emptySubtitle: {
        fontSize: 15,
        color: '#666',
        textAlign: 'center',
    },
    listContent: {
        paddingBottom: 20,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    modalContent: {
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 24,
        width: '100%',
        maxWidth: 400,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.25,
        shadowRadius: 20,
        elevation: 10,
    },
    modalTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 24,
        textAlign: 'center',
        color: '#1a1a1a',
    },
    inputContainer: {
        marginBottom: 20,
    },
    inputLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
        marginBottom: 8,
    },
    input: {
        height: 50,
        width: '100%',
        borderWidth: 2,
        borderColor: '#e0e0e0',
        borderRadius: 12,
        paddingHorizontal: 16,
        backgroundColor: '#f8f9fa',
        color: '#000',
        fontSize: 15,
    },
    textArea: {
        height: 120,
        paddingTop: 16,
    },
    modalButtonView: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 8,
    },
    cancelButton: {
        flex: 1,
        backgroundColor: '#f0f0f0',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    cancelButtonText: {
        color: '#666',
        fontWeight: '600',
        fontSize: 16,
    },
    submitButton: {
        flex: 1,
        backgroundColor: '#007AFF',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        shadowColor: '#007AFF',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    submitButtonText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 16,
    },
});