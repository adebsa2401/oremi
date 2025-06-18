export function getExtractionPrompt(textOCR: string) {
    return `
  Tu es un expert en documents administratifs béninois. Tu reçois du texte brut issu de l’OCR d’un document officiel : carte d’identité (CIP, NPI, CEDAO), permis de conduire ou carte grise.
  
  Ta mission :
  1. Identifier automatiquement le type de document.
  2. Extraire les informations pertinentes dans un JSON bien structuré.
  3. Corriger les erreurs possibles dues à l’OCR.
  4. Pour toute donnée manquante ou illisible, retourne la clé avec la valeur \`null\`.
  
  Voici le texte OCR brut :
  """${textOCR}"""
  
  Réponds uniquement avec un JSON dans ce format :
  {
    "type_document": "CIP" | "NPI" | "CEDAO" | "permis_conduire" | "carte_grise",
    "nom": string | null,
    "prenoms": string | null,
    "date_naissance": string | null, // format ISO: YYYY-MM-DD
    "lieu_naissance": string | null,
    "numero_document": string | null,
    "date_delivrance": string | null,
    "date_expiration": string | null,
    "categorie_permis": string | null,       // applicable uniquement pour permis de conduire
    "immatriculation": string | null,        // applicable uniquement pour carte grise
    "marque": string | null,                 // idem
    "modele": string | null,                 // idem
    "puissance": string | null,              // idem
    "nom_proprietaire": string | null        // carte grise uniquement
  }
    `;
}
