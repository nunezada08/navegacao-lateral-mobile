export default function PerfilScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.emoji}>👤</Text>
            <Text style={styles.text}>Tela Perfil</Text>
            <Text style={styles.subTitle}>Informações do Usuário</Text>
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    emoji: {
        fontSize: 48,
        marginBottom: 12,
    },
    text: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#250ef7',
    },
    subTitle: {
        fontSize: 16,
        color: '#666',
        marginTop: 8,
    },
});