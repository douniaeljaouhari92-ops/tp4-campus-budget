import { useRef, useState } from 'react';
import { FlatList,Pressable ,StyleSheet,Text, TextInput,View,} from 'react-native';

 type Categorie = 'Cours' | 'Transport' | 'Vie';

 type Filtre =  'Toutes' | 'En attente' ;
 
type Depense = {
   id: number;
  libelle:string;
  montant: number;
  categorie : Categorie;
  validee : boolean ;
};

export default function App() {
  const [libelle, setLibelle] = useState('');
  const [montant, setMontant] = useState('');
  const [categorie, setCategorie] = useState<Categorie>('Cours');
 const [message, setMessage] = useState('');
 const [editingId, setEditingId] = useState<number | null>(null);
 const [filtre, setFiltre] =useState<Filtre>('Toutes') ;
  const [depenses , setDepenses] = useState<Depense[]>([
    {id: 1,libelle: 'Cahier',montant: 35,categorie: 'Cours',validee: true,},
    {id: 2,libelle: 'Transport',montant: 20,categorie: 'Transport',validee: false,},
    {id: 3,libelle: 'Livre',montant: 120,categorie: 'Cours',validee: true,},
    {id: 4,libelle: 'Café',montant: 15,categorie: 'Vie',validee: false,},
  ]); 
const prochainId = useRef(5) ;

 const nombreDepenses = depenses.length ;
const montantTotal =depenses.reduce(
  (total, depense) =>total + depense.montant,0
);
 const montantValide = depenses
  .filter((depense) => depense.validee)
  .reduce((total, depense) => total + depense.montant, 0);

 const  montantAttente =montantTotal - montantValide ;
const budgetRestant = 200 - montantTotal;
 const depensesAffichees =
 filtre === 'En attente'
    ? depenses.filter((depense) => !depense.validee)
    : depenses;

  function verifierSaisie(){
    if (libelle.trim().length === 0) {
      setMessage('Veuillez saisir un libellé.');
     return;}
   const valeur = montant.trim().replace(',', '.');

     if (!/^\d+(\.\d{1,2})?$/.test(valeur) || Number(valeur) <= 0) {
      setMessage('Veuillez saisir un montant positif avec deux chiffres décimaux maximum.');
       return;}
     setMessage('Saisie valide.');

if (editingId !== null) {
   setDepenses((ancienneListe) =>
    ancienneListe.map((depense) =>
      depense.id === editingId
        ? {
            ...depense,
            libelle: libelle.trim(),
            montant: Number(valeur) ,
            categorie: categorie, }
        : depense
    ));

   setEditingId(null);
  setLibelle('');
  setMontant('');
   setCategorie('Cours') ;
   setMessage('Dépense modifiée avec succès.');
  return;
}

  const nouvelleDepense: Depense = {
   id: prochainId.current ,
   libelle:libelle.trim(),
  montant : Number(valeur),
  categorie : categorie,
  validee : false ,
};
 setDepenses((ancienneListe) => [...ancienneListe, nouvelleDepense]);
 prochainId.current += 1;
 setLibelle('');
setMontant('');
setCategorie('Cours') ;

 setMessage('Dépense ajoutée avec succès.');
}

 function changerStatut(id : number){
   setDepenses((ancienneListe) =>
    ancienneListe.map((depense) =>
       depense.id === id
        ? { ...depense, validee: !depense.validee}
        : depense
   ));
 }
  function supprimerDepense(id: number) {
    setDepenses((ancienneListe) =>
    ancienneListe.filter((depense) => depense.id !== id)
  );
  if (editingId === id) {
   annulerModification();}
   setMessage('Dépense supprimée.');
   }

   function commencerModification(depense: Depense){
  setEditingId(depense.id);
  setLibelle(depense.libelle) ;
   setMontant (String(depense.montant));
   setCategorie(depense.categorie);
   setMessage('') ;
}

function annulerModification(){
setEditingId(null);
  setLibelle('') ;
  setMontant('') ;
   setCategorie('Cours');
   setMessage('');
}

  return (
    <View style={styles.page}>
      <Text style={styles.titre}>CampusBudget</Text>

      <TextInput
        placeholder="Libellé de la dépense"
        value={libelle}
        onChangeText={setLibelle}
        style={styles.champ}
      />
      <TextInput
        placeholder="Montant en MAD"
        value={montant}
        onChangeText={setMontant}
        keyboardType="decimal-pad"
        style={styles.champ}
      />

      <Text style={styles.sousTitre}>Catégorie</Text>

<View style={styles.categories}>
  {(['Cours', 'Transport', 'Vie'] as Categorie[]).map((cat) => (
    <Pressable
      key={cat}
      onPress={() => setCategorie(cat)}
      style={[
        styles.boutonCategorie,
        categorie === cat && styles.categorieActive,
      ]}
    >
      <Text style={styles.texteCategorie}>{cat}</Text>
    </Pressable>
  ))}

</View>

<Pressable
  style={styles.boutonAjouter}
  onPress={verifierSaisie}
>
  <Text style={styles.texteBouton}>
    {editingId !== null ? 'Enregistrer' : 'Ajouter'}</Text>
</Pressable>

{editingId !== null && (
   <Pressable
    style={styles.boutonAjouter}
    onPress={annulerModification}>
    <Text style={styles.texteBouton}>Annuler</Text>
  </Pressable>
 )}

{message !== '' && (
  <Text style={styles.message}>{message}</Text>
)}
 
 <View style={styles.statistiques}>
  <Text style={styles.sousTitre}>Statistiques</Text>

  <Text>Nombre de dépenses :{nombreDepenses}</Text>
 <Text>Montant total : {montantTotal} MAD</Text>
 <Text>Montant validé: {montantValide} MAD</Text>
 <Text>Montant en attente:  {montantAttente} MAD</Text>

<Text>
  {montantTotal > 200
    ? `Budget dépassé de ${montantTotal - 200} MAD`
    : `Budget restant : ${budgetRestant} MAD`}
 </Text>
</View>
      <Text style={styles.sousTitre}>Liste des dépenses</Text>
      <View style={styles.categories}>
      <Pressable
        style={styles.boutonCategorie}
       onPress={() => setFiltre('Toutes')}>
    <Text style={styles.texteCategorie}>Toutes</Text>
    </Pressable>

    <Pressable
    style={styles.boutonCategorie}
     onPress={() => setFiltre('En attente')}>
    <Text style={styles.texteCategorie}>En attente</Text>
   </Pressable>
   </View>

      <FlatList
        data={depensesAffichees}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.carte}>
             <Text style={styles.nom}>{item.libelle}</Text>
            <Text>Montant: {item.montant} MAD</Text>
            <Text>Catégorie : {item.categorie}</Text>

             <Text>
              Statut : {item.validee ? 'Validée' : 'En attente'}
            </Text>
            <Pressable
               style={styles.boutonAjouter}
               onPress={() => commencerModification(item)}>
              <Text style={styles.texteBouton}>Modifier</Text>
              </Pressable>
            <Pressable
              style={styles.boutonAjouter}
             onPress={() => changerStatut(item.id)} >
            <Text style={styles.texteBouton}>
              {item.validee ? 'Remettre en attente' : 'Valider'}
              </Text>
              </Pressable>
               <Pressable
               style={styles.boutonAjouter }
               onPress={() => supprimerDepense(item.id)}>
              <Text style={styles.texteBouton}>Supprimer </Text>
              </Pressable>
           </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  page: {flex: 1,backgroundColor: '#F2F7FD', padding: 18,paddingTop: 50,},
  titre: { fontSize: 27,fontWeight: '700',color: '#00235C',marginBottom: 20,textAlign: 'center',},
  champ: { backgroundColor: 'white',borderWidth: 1,borderColor: '#B8CEE8',borderRadius: 9,
    padding: 12,marginBottom: 12,fontSize: 16, },
  sousTitre: {fontSize: 19,fontWeight: '700', color: '#00235C',marginTop: 10,marginBottom: 12,},
  carte: {backgroundColor: 'white',padding: 14,borderRadius: 10,marginBottom: 10,borderWidth: 1,
    borderColor: '#DAE6F5',},
  nom: {fontSize: 17,fontWeight: '700',color: '#00235C', marginBottom: 5, },
categories: {flexDirection: 'row',justifyContent: 'space-between',marginBottom: 12,},
  boutonCategorie: {backgroundColor: 'white',padding: 12, borderRadius: 8,borderWidth: 1,borderColor: '#B8CEE8',},
  categorieActive: {backgroundColor: '#D6E7FF',borderColor: '#00235C', },
  texteCategorie: {color: '#00235C',fontWeight: '600',},
  boutonAjouter: {backgroundColor: '#00235C',padding: 14,borderRadius: 9, alignItems: 'center',marginBottom: 10,},
  texteBouton: {color: 'white',fontSize: 16,fontWeight: '700',},
  message: {textAlign: 'center',marginBottom: 10,color: '#00235C',},

  statistiques: {backgroundColor: 'white', padding: 14, borderRadius: 10,marginBottom: 15,
  borderWidth: 1,borderColor: '#DAE6F5',},
});
