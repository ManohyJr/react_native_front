import React, { useState, useEffect, useCallback } from 'react';
import { StyleSheet, View, Text, Button, FlatList, ActivityIndicator, TouchableOpacity, TextInput } from 'react-native';
import axios from 'axios';
import { useRoute, useNavigation, useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { api } from '../../../action/connection';

export default function StudentList() {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [menuVisible, setMenuVisible] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const navigation = useNavigation();
    const route = useRoute();
    const ap = api;
    
    useEffect(() => {
        fetchEleves();
    }, []);

    useFocusEffect(
        useCallback(() => {
            fetchEleves();
        }, [])
    );

    const fetchEleves = () => {
        setLoading(true);
        axios.get(ap + '/students')
            .then(response => {
                setStudents(response.data);
                setLoading(false);
            })
            .catch(error => {
                setError(error.response ? error.response.data : 'Erreur de connexion au serveur');
                setLoading(false);
            });
    };

    const handleDelete = (id) => {
        const req = `${ap}/students/${id}`;
        
        axios.delete(req)
            .then(response => {
                setStudents(prevStudents => prevStudents.filter(student => student._id !== id));
            })
            .catch(error => {
                console.error('Erreur lors de la suppression de l\'élève :', error);
            });
    };

    const handleEdit = (id) => {
        navigation.navigate('ModifierEleve', { id });
    };

    const handleAdd = () => {
        navigation.navigate('AjoutElev');
    };

    const handleHome = () => {
        navigation.navigate('HOME');
    };

    const handleMenuToggle = () => {
        setMenuVisible(!menuVisible);
    };

    const renderEleve = ({ item }) => (
        <View style={styles.card}>
            <Text style={styles.cardText}>Matricule: {item._id}</Text>
            <Text style={styles.cardText}>Nom complet: {item.nom}</Text>
            <Text style={styles.cardText}>Âge: {item.age}</Text>
            <Text style={styles.cardText}>Niveau: {item.niveau}</Text>
            <View style={styles.buttonContainer}>
                <Button title="Modifier" onPress={() => handleEdit(item._id)} />
                <Button title="Supprimer" color="red" onPress={() => handleDelete(item._id)} />
            </View>
        </View>
    );

    const filteredStudents = students.filter(student => 
        student._id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.nom.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (loading) {
        return <ActivityIndicator size="large" color="#0000ff" />;
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.menuButton} onPress={handleMenuToggle}>
                    <Ionicons name="menu" size={32} color="white" />
                </TouchableOpacity>
                <Text style={styles.title}>Liste des Élèves</Text>
            </View>
            {menuVisible && (
                <View style={styles.menu}>
                    <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('AfficheCours')}>
                        <Text style={styles.menuItemText}>AfficheCours</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('AfficheEvaluation')}>
                        <Text style={styles.menuItemText}>AfficheEvaluation</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('AfficheNote')}>
                        <Text style={styles.menuItemText}>AfficheNote</Text>
                    </TouchableOpacity>
                </View>
            )}
            <View style={styles.searchContainer}>
                <TextInput
                    style={styles.searchInput}
                    placeholder="Rechercher par ID ou nom"
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                />
                <Ionicons name="search" size={24} color="black" style={styles.searchIcon} />
            </View>
            <FlatList
                data={filteredStudents}
                keyExtractor={(item) => item._id}
                renderItem={renderEleve}
                contentContainerStyle={styles.list}
            />
            <View style={styles.bottomButtons}>
                <TouchableOpacity style={styles.homeButton} onPress={handleHome}>
                    <Ionicons name="home" size={40} color="blue" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
                    <Ionicons name="add-circle-outline" size={40} color="green" />
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#007bff',
        paddingTop: 30,
        paddingVertical: 10,
        paddingHorizontal: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
        elevation: 3,
    },
    title: {
        fontSize: 22,
        color: 'white',
        flex: 1,
        textAlign: 'center',
    },
    card: {
        backgroundColor: 'white',
        borderRadius: 10,
        marginBottom: 15,
        padding: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
        elevation: 3,
    },
    cardText: {
        fontSize: 16,
        marginBottom: 5,
    },
    buttonContainer: {
        marginTop: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    error: {
        color: 'red',
        marginBottom: 20,
        textAlign: 'center',
    },
    success: {
        color: 'green',
        marginBottom: 20,
        textAlign: 'center',
    },
    addButton: {
        marginRight: 20,
    },
    homeButton: {
        marginLeft: 20,
    },
    bottomButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        position: 'absolute',
        bottom: 20,
        width: '100%',
    },
    menuButton: {
        marginLeft: 10,
    },
    menu: {
        position: 'absolute',
        top: 70,
        left: 10,
        backgroundColor: 'white',
        borderRadius: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 5,
        padding: 10,
        zIndex: 1,
        width: 200,
    },
    menuItem: {
        paddingVertical: 10,
    },
    menuItemText: {
        fontSize: 18,
        color: '#007bff',
    },
    list: {
        paddingBottom: 80, // Add padding to avoid overlap with the bottom buttons
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        margin: 15,
        backgroundColor: 'white',
        borderRadius: 5,
        paddingHorizontal: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
        elevation: 3,
    },
    searchInput: {
        flex: 1,
        height: 40,
        fontSize: 16,
    },
    searchIcon: {
        marginLeft: 10,
    },
});
