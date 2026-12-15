# KIKA · Alto Rendimento — publicação

## Ficheiros (todos na raiz do repositório)
- `index.html` (a app inteira)
- `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png` (instalar no telemóvel / offline)

## Publicar no GitHub Pages
1. No GitHub, cria um repositório novo, por exemplo `KIKA-AR`. Pode ser privado se tiveres GitHub Pro; senão, público (os dados não ficam no repositório, só o código).
2. **Add file → Upload files**: arrasta os 5 ficheiros → **Commit changes**.
3. **Settings → Pages → Branch: `main` / `(root)` → Save**.
4. Passado 1–2 min fica em `https://simaofam.github.io/KIKA-AR/`.

Não é preciso mexer na Firebase: a app usa o mesmo projeto da FOCA (`foca-natacao`) e a coleção `seasons`, que as regras já permitem. Os documentos começam por `kikaar_…` e não interferem com a FOCA.

## Primeira entrada
1. Abre o site, escolhe **Simão**, escreve um PIN com **6 ou mais carateres** → **Entrar** → confirma «Criar um espaço novo».
2. A Kika abre o mesmo link, escolhe **Kika** e escreve **o mesmo PIN**.
3. Instalar: iPhone → Partilhar → «Adicionar ao ecrã principal»; Android → ⋮ → «Instalar app».

## Segurança
- Tudo (dados, PDFs e fotos) é cifrado no dispositivo com o PIN (AES-256). Na Firestore só fica texto ilegível.
- **Se o PIN se perder, os dados não se recuperam.** Guarda o PIN num sítio seguro.
- «Exportar cópia» gera um ficheiro **não cifrado**: guarda-o com cuidado.
- Há uma cópia de segurança automática por dia (14 dias) em ⚙️ → Cópias de segurança.

## Atualizar a app
Substitui o `index.html` no repositório. Se o telemóvel continuar a mostrar a versão antiga, fecha e volta a abrir a app (ou reinstala).
