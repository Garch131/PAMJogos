import React, { useState } from "react";
import { Text, View, StyleSheet, FlatList, Button, Modal, Image, TouchableOpacity, ScrollView } from 'react-native';

function Lista() {
    const [produtoSelecionado, setProdutoSelecionado] = useState(null);

    const produtos = [
        {
            id: 1,
            nome: "Mario Maker 2",
            fabricante: "Nintendo",
            preco: 300.00,
            descricao: "Crie suas próprias fases",
            imagem: require('./maker.jpg')
        },
        {
            id: 2,
            nome: "Sonic Adventure 2",
            fabricante: "Sega",
            preco: 200.00,
            descricao: "Aventure-se com o ouriço mais rápido de todos",
            imagem: require('./sonic.png')
        },
        {
            id: 3,
            nome: "Crash Bandicoot",
            fabricante: "Sony",
            preco: 150.00,
            descricao: "Crash lhe aguarda",
            imagem: require('./crash.jpg')
        },
        {
            id: 4,
            nome: "Mario Party Superstars",
            fabricante: "Nintendo",
            preco: 300.00,
            descricao: "Venha se divertir no jogo de tabuleiro do Mario",
            imagem: require('./party.jpg')
        },
        {
            id: 5,
            nome: "Donkey Kong Bananza",
            fabricante: "Nintendo",
            preco: 400.00,
            descricao: "Aventure-se Donkey Kong nesse jogo espetacular",
            imagem: require('./kong.jpg')
        },
        {
            id: 6,
            nome: "Banjoo Kazooie",
            fabricante: "Nintendo",
            preco: 150.00,
            descricao: "Venha se divertir em Banjoo Kazooie",
            imagem: require('./kazooie.jpg')
        }
    ];

    return (
        <ScrollView style={css.caixa}>
            <Text style={css.lista}>Lista de produtos</Text>
            <FlatList
                data={produtos}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={css.itemLista}>
                        <Text>Id: {item.id}</Text>
                        <Text>Nome: {item.nome}</Text>
                        <Text>Fabricante: {item.fabricante}</Text>
                        <Text>Preço: R$ {item.preco.toFixed(2)}</Text>
                        <View style={{
                            marginVertical: 5 }}>
                            <TouchableOpacity
                                style={css.botaoDescricao}
                                onPress={() => setProdutoSelecionado(item)}
                                >
                                <Text style={css.textoBotao}>Descrição</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
            />

            <Modal
                visible={produtoSelecionado !== null}
                animationType="slide"
                transparent={true}
                onRequestClose={() => setProdutoSelecionado(null)}
            >
                <View style={css.modalContainer}>
                    <View style={css.modalContent}>
                        <Text style={css.modalTitle}>{produtoSelecionado?.nome}</Text>
                        <Image source={produtoSelecionado?.imagem} style={css.imagem} />
                        <Text style={css.descricao}>{produtoSelecionado?.descricao}</Text>
                        <TouchableOpacity style={css.botaoFechar} onPress={() => setProdutoSelecionado(null)}>
                            <Text style={{ color: '#fff' }}>Fechar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </ScrollView>
    );
}

export default Lista;

const css = StyleSheet.create({
    caixa: {
        marginTop: 20,
        width: '90%',
        alignSelf: 'center'
    },
    lista: {
        backgroundColor: "cyan",
        height: 50,
        marginBottom: 10,
        textAlign: 'center',
        textAlignVertical: 'center',
        fontSize: 18,
        fontWeight: 'bold',
        borderWidth: 1,
        borderColor: "#000",
        borderRadius: 10,
    },
    itemLista: {
        alignItems: 'center',
        backgroundColor: "#33bbcc",
        borderWidth: 1,
        borderColor: "#000",
        borderRadius: 10,
        padding: 10,
        marginBottom: 10
    },
    modalContainer: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center'
    },
    modalContent: {
        width: '80%',
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 10,
        alignItems: 'center'
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 10
    },
    imagem: {
        width: 150,
        height: 150,
        marginBottom: 10
    },
    descricao: {
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 15
    },
    botaoFechar: {
        backgroundColor: '#33bbcc',
        padding: 10,
        borderRadius: 5
    },
    botaoDescricao: {
        backgroundColor: '#007BFF',    
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 25,  
        alignItems: 'center',
        marginTop: 5
      },
      textoBotao: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold'
      }
});