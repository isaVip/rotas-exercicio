import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface Receita {
  titulo: string;
  descricao: string;
  ingredientes: string[];
  modoPreparo: string[];
  imagem: string; 
}

const acervoReceitas: { [key: string]: Receita } = {
  "surpresa-de-uva": {
    titulo: "Surpresa de Uva",
    descricao: "Docinho com uvas verdes cobertas de brigadeiro branco.",
    imagem: "https://i.pinimg.com/1200x/66/63/f2/6663f282982990e691e15614209258bf.jpg",
    ingredientes: [
      "2 latas de leite condensado",
      "2 colheres de sopa de manteiga",
      "200g de uvas verdes sem sementes",
      "Açúcar cristal para enrolar",
    ],
    modoPreparo: [
      "Em uma panela, coloque o leite condensado e a manteiga.",
      "Mexa em fogo baixo até desgrudar do fundo (ponto de brigadeiro).",
      "Deixe esfriar, envolva cada uva com o brigadeiro branco.",
      "Passe no açúcar cristal e sirva.",
    ],
  },
  "palha-italiana": {
    titulo: "Palha Italiana",
    descricao: "Clássica mistura de brigadeiro com biscoito maisena quebradinho.",
    imagem: "https://i.pinimg.com/1200x/7a/af/54/7aaf54dd546b952a9757dd5127be471b.jpg",
    ingredientes: [
      "1 lata de leite condensado",
      "4 colheres de sopa de chocolate em pó",
      "1 colher de sopa de manteiga",
      "200g de biscoito maisena picado",
      "Açúcar refinado para polvilhar",
    ],
    modoPreparo: [
      "Prepare um brigadeiro com leite condensado, chocolate e manteiga.",
      "Desligue o fogo e acrescente o biscoito picado.",
      "Misture bem e despeje em uma forma untada.",
      "Polvilhe açúcar, corte em quadradinhos e sirva.",
    ],
  },
  "tortinha-de-limao": {
    titulo: "Tortinha de Limão",
    descricao: "Massa crocante com recheio de limão e cobertura de merengue.",
    imagem: "https://i.pinimg.com/736x/e7/36/22/e736229ccdfda6d5aa97d2b8d72fe664.jpg",
    ingredientes: [
      "200g de biscoito triturado",
      "100g de manteiga derretida",
      "1 lata de leite condensado",
      "Suco de 2 limões",
      "Raspas de limão",
      "Merengue ou chantilly para cobrir",
    ],
    modoPreparo: [
      "Misture o biscoito com a manteiga e forre forminhas.",
      "Misture o leite condensado com o suco e raspas de limão.",
      "Recheie as massas e cubra com merengue.",
      "Leve ao forno para dourar levemente.",
    ],
  },
  "tiramisu": {
    titulo: "Tiramisu",
    descricao: "Sobremesa italiana com camadas de biscoito, café e creme mascarpone.",
    imagem: "https://i.pinimg.com/736x/0e/c2/89/0ec289492947872976c5c52215280faa.jpg",
    ingredientes: [
      "200g de biscoito tipo champanhe",
      "300g de queijo mascarpone",
      "3 ovos (claras e gemas separadas)",
      "100g de açúcar",
      "Café forte sem açúcar",
      "Cacau em pó para polvilhar",
    ],
    modoPreparo: [
      "Bata as gemas com o açúcar até esbranquiçar e misture o mascarpone.",
      "Bata as claras em neve e incorpore delicadamente.",
      "Molhe os biscoitos no café e monte camadas com o creme.",
      "Finalize com cacau em pó e leve à geladeira.",
    ],

  },

  "coxinha-de-frango": {
    titulo: "Coxinha de Frango",
    descricao: "Clássico salgado brasileiro, recheado de frango desfiado e cremoso.",
    imagem: "https://i.pinimg.com/1200x/95/c6/37/95c637aa3e388ae6aea01260008c5890.jpg",
    ingredientes: [
      "500g de peito de frango cozido e desfiado",
      "1 cebola picada",
      "2 dentes de alho picados",
      "2 colheres de sopa de requeijão",
      "2 xícaras de leite",
      "2 colheres de sopa de manteiga",
      "2 xícaras de farinha de trigo",
      "Farinha de rosca, ovo e óleo para empanar e fritar",
    ],
    modoPreparo: [
      "Refogue o frango com cebola e alho, misture o requeijão e reserve.",
      "Em uma panela, aqueça o leite com a manteiga.",
      "Adicione a farinha e mexa até soltar do fundo da panela.",
      "Modele a massa, recheie com o frango e feche em formato de coxinha.",
      "Passe no ovo, depois na farinha de rosca e frite em óleo quente.",
    ],

  },

  "esfirra-aberta": {
    titulo: "Esfirra Aberta",
    descricao: "Esfirra macia, aberta e recheada com carne temperada.",
    imagem: "https://i.pinimg.com/736x/59/7f/8d/597f8d048d49f17b58e44fcd3db63f12.jpg",
    ingredientes: [
      "500g de farinha de trigo",
      "1 colher de sopa de açúcar",
      "1 colher de sopa de fermento biológico seco",
      "250ml de leite morno",
      "2 colheres de sopa de óleo",
      "300g de carne moída",
      "1 tomate picado",
      "1 cebola picada",
      "Sal e temperos a gosto",
    ],
    modoPreparo: [
      "Misture a farinha, fermento, açúcar, leite e óleo até formar uma massa macia.",
      "Deixe crescer por 1 hora.",
      "Abra pequenos discos e modele as esfirras abertas.",
      "Recheie com carne, tomate e cebola temperados.",
      "Asse em forno médio até dourar.",
    ],

  },

  "bolinho-de-arroz": {
    titulo: "Bolinho de Arroz",
    descricao: "Receita prática feita com arroz, crocante por fora e macia por dentro.",
    imagem: "https://i.pinimg.com/736x/a7/4c/94/a74c94f58d70ccd6cdf5695a2f08de5c.jpg",
    ingredientes: [
      "2 xícaras de arroz cozido",
      "2 ovos",
      "4 colheres de sopa de queijo ralado",
      "2 colheres de sopa de farinha de trigo",
      "Salsinha a gosto",
      "Sal e pimenta a gosto",
      "Óleo para fritar",
    ],
    modoPreparo: [
      "Misture o arroz, ovos, queijo, farinha e temperos.",
      "Modele os bolinhos com a mão.",
      "Frite em óleo quente até dourar.",
      "Escorra no papel toalha e sirva.",
    ],

  },

  "lasanha": {
    titulo: "Lasanha",
    descricao: "Deliciosa massa em camadas com molho bolonhesa e muito queijo.",
    imagem: "https://i.pinimg.com/1200x/67/d4/b0/67d4b0507f15718fac7e807546148b42.jpg",
    ingredientes: [
      "500g de massa de lasanha pré-cozida",
      "500g de carne moída",
      "1 lata de molho de tomate",
      "1 cebola picada",
      "2 dentes de alho picados",
      "300g de queijo muçarela",
      "200g de presunto",
      "Parmesão ralado",
    ],
    modoPreparo: [
      "Refogue a carne com cebola e alho, adicione o molho de tomate.",
      "Em uma forma, faça camadas de massa, molho, presunto e queijo.",
      "Repita até acabar os ingredientes.",
      "Finalize com molho e parmesão ralado.",
      "Leve ao forno médio por 30 minutos.",
    ],

  },
};


export default function ReceitaDetalheScreen() {
  const { nome, origem } = useLocalSearchParams<{ nome: string; origem?: string }>();
  const receita = nome ? acervoReceitas[nome] : null;

  if (!receita) {
    return (
      <View style={styles.scrollContainer}>

        <Text style={styles.errorHeader}>Receita não encontrada</Text>
        <Text style={styles.errorMessage}>
          O identificador "{nome}" não corresponde a nenhuma receita registrada.
        </Text>

      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer} style={styles.scrollView}>

      <View style={styles.cabecalhoImagemContainer}>
        <Image
          source={{ uri: receita.imagem || 'https://via.placeholder.com/600x350.png?text=Sem+Imagem' }}
          style={styles.imagem}
          resizeMode="cover"
        />

        <TouchableOpacity
          style={styles.botaoVoltar}
          onPress={() => {
            if (origem === "doces") router.push("/livros/doces");
            else if (origem === "salgados") router.push("/livros/salgados");
            else router.push("/");
          }}
        >
          <Text style={styles.textoBotaoVoltar}>←</Text>
        </TouchableOpacity>

      </View>

      <View style={styles.containerConteudo}>

        <Text style={styles.title}>{receita.titulo}</Text>
        <View style={styles.subtituloInvisivel}>
          <Text style={styles.subTitle}>{origem === 'doces' ? 'Doce' : 'Salgado'}</Text>
        </View>

        <View style={styles.espacoBlocosInfo} />

        <Text style={styles.sectionHeader}>Ingredientes</Text>

        {receita.ingredientes.map((item, index) => (
          <Text key={index} style={styles.listItem}>
            <Text style={styles.pontoLista}>• </Text>{item}
          </Text>
        ))}

        <Text style={styles.sectionHeader}>Modo de Preparo</Text>
        <Text style={styles.content}>{receita.descricao}</Text> 

        {receita.modoPreparo.map((item, index) => (
          <Text key={index} style={styles.listItem}>
            <Text style={styles.numeroPasso}>{index + 1}. </Text>{item}
          </Text>
        ))}
      </View>

      <View style={styles.footer}></View>

    </ScrollView>
  );

}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: '#FFFFFF', 
  },

  scrollContainer: {
    paddingBottom: 60,
  },

  cabecalhoImagemContainer: {
    width: '100%',
    height: 350, 
    position: 'relative',
    backgroundColor: '#FFC107', 
    borderBottomLeftRadius: 30, 
    borderBottomRightRadius: 30,
    overflow: 'hidden', 
  },

  imagem: {
    width: "100%",
    height: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
  },

  botaoVoltar: {
    position: 'absolute',
    top: 50,
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)', 
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },

  textoBotaoVoltar: {
    color: '#444',
    fontSize: 24,
    fontWeight: 'bold',
  },

  containerConteudo: {
    paddingHorizontal: 25,
    marginTop: -30, 
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingTop: 30,
    minHeight: 500,
  },

  title: { 
    fontSize: 32,
    fontWeight: 'bold',
    color: '#444',
    marginBottom: 5,
    lineHeight: 38,
  },

  subtituloInvisivel: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: -90,
  },

  subTitle: { 
    marginTop: 2,
    fontSize: 16,
    color: '#999',
    fontWeight: '600',
  },

  caixaAvaliacao: {
    backgroundColor: '#FFC107',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },

  textoAvaliacao: {
    color: '#333',
    fontWeight: 'bold',
    fontSize: 16,
  },

  espacoBlocosInfo: {
    height: 80, 
    marginBottom: 30,
    backgroundColor: 'transparent',
  },

  sectionHeader: { 
    fontSize: 22,
    fontWeight: 'bold',
    color: '#444',
    marginTop: 15,
    marginBottom: 10,
    borderBottomWidth: 0,
  },

  content: {
    fontSize: 16,
    color: '#444',
    lineHeight: 24,
    marginBottom: 15,
    textAlign: 'left',
  },

  listItem: { 
    fontSize: 16,
    color: '#444',
    marginBottom: 8,
    paddingLeft: 5,
    lineHeight: 22,
  },

  pontoLista: {
    color: '#FFC107', 
    fontWeight: 'bold',
  },

  numeroPasso: {
    fontWeight: 'bold',
    color: '#FFC107',
  },

  errorHeader: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    color: '#D32F2F', 
    marginBottom: 12, 
    textAlign: 'center', 
  },

  errorMessage: { 
    fontSize: 16, 
    color: '#C62828', 
    textAlign: 'center', 
    lineHeight: 22, 
    paddingHorizontal: 15, 
  },

  footer: { 
    height: 50, 
  }

});