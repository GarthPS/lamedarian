# Régénérer les données WebAssembly intégrées

Le moteur est écrit dans [`engine.wat`](../engine.wat). Le navigateur ne charge
pas de fichier `.wasm` séparé : ses octets sont intégrés sous forme de chaîne
Base64 dans [`js/wasm-engine.js`](../js/wasm-engine.js). Cette approche permet
notamment d'ouvrir le jeu directement avec `file://`.

## Procédure (Windows / PowerShell)

1. Installer [WABT](https://github.com/WebAssembly/wabt), qui fournit `wat2wasm`,
   et vérifier que cette commande est accessible depuis PowerShell.
2. Depuis la racine du dépôt, compiler la source :

   ```powershell
   wat2wasm .\engine.wat -o .\engine.wasm
   ```

3. Convertir le binaire obtenu en Base64 :

   ```powershell
   $wasmBase64 = [Convert]::ToBase64String(
     [IO.File]::ReadAllBytes(".\engine.wasm")
   )
   $wasmBase64
   ```

4. Copier la chaîne affichée et remplacer uniquement la valeur de
   `wasmBase64` en haut de `js/wasm-engine.js`. Conserver les guillemets et le
   point-virgule. Ne pas encoder le texte de `engine.wat` : il faut encoder les
   octets du `.wasm` compilé.
5. Recharger le jeu et vérifier que l'indicateur affiche « Moteur WebAssembly
   actif ». La compilation doit continuer à exporter `integrate_position` et
   `can_hit`, utilisés par le code JavaScript.
6. Le fichier `engine.wasm` est un artefact temporaire de génération : il n'est
   pas utilisé au chargement du jeu et n'a pas besoin d'être conservé.

Après toute modification de `engine.wat`, refaire ces étapes afin que la chaîne
Base64 intégrée corresponde au module compilé.
