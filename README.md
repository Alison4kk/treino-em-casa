# Treino em casa

App de treino full-body em casa: três treinos (A, B e C) com ilustrações, calendário, edição dos exercícios e gamificação leve (pontos, níveis, sequência de semanas e conquistas).

É um site estático (HTML, CSS e JavaScript puros, sem build), feito para o GitHub Pages.

## Arquivos

- `index.html`: estrutura da página
- `styles.css`: visual
- `data.js`: treinos padrão, aquecimento e lista de ilustrações
- `app.js`: telas, gamificação e sincronização
- `img/`: ilustrações dos exercícios (início e fim do movimento)
- `icons/` e `manifest.webmanifest`: ícone do app e dados para instalar na tela inicial

## Créditos das ilustrações

- Crucifixo, crunch, flexão, rosca martelo, rosca concentrada, mergulho, bicicleta, supino fechado, tríceps francês, tríceps acima da cabeça e prancha lateral: Everkinetic, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Weight_training_diagrams), licença [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Foram adaptadas (início e fim lado a lado, fundo cinza) e seguem a mesma licença.
- Dead bug: [WorkoutLabs](https://workoutlabs.com), uso pessoal.
- As demais foram geradas com o Gemini.

## Publicar no GitHub Pages

1. Crie um repositório (público, no plano gratuito) e envie estes arquivos para a branch `main`.
2. No repositório, abra **Settings → Pages**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`, e salve.
3. Em um ou dois minutos o app fica em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

O código fica público, mas seus dados não: eles ficam no seu navegador e no seu bin privado do JSONBin.

## Instalar no celular

- **iPhone:** abra o site no Safari, toque em **Compartilhar → Adicionar à Tela de Início**. O app abre em tela cheia, com o ícone e o nome "Treino".
- **Android:** no Chrome, menu **⋮ → Adicionar à tela inicial** (ou **Instalar app**).

No iPhone, o app da tela de início guarda os dados separado do Safari. Para ver o mesmo histórico nos dois, conecte os dois ao mesmo bin na aba **Dados**.

## Salvar na nuvem (JSONBin)

Sem configurar nada, o app salva só no navegador. Para sincronizar entre aparelhos:

1. Entre em [jsonbin.io](https://jsonbin.io) com sua conta do Google ou do GitHub.
2. Em **API Keys**, crie uma **Access Key** com as permissões **Read**, **Update** e **Create**.
3. No app, abra a aba **Dados**, cole a chave e deixe o ID do bin em branco. O app cria um bin privado e mostra o ID.
4. Nos outros aparelhos, cole a mesma chave e o mesmo ID do bin.

Como o app economiza requisições:

- Lê a nuvem ao abrir o app e ao voltar para ele depois de alguns minutos.
- Envia as mudanças no máximo a cada 5 minutos enquanto você treina, logo ao concluir um treino ou editar os treinos, e quando você sai do app.
- Um treino costuma gastar umas 10 requisições.

O plano grátis do JSONBin dá **10.000 requisições uma única vez** (somando todos os aparelhos) e registros de até **100 KB**. A aba Dados mostra quantas requisições este aparelho já fez e o tamanho dos dados.

Quando dois aparelhos mudam coisas diferentes, o app junta as duas versões. Em cada dia e nos treinos, fica a versão alterada por último.

### Segurança da chave

- A chave não fica no código: é digitada no app e guardada só no navegador daquele aparelho.
- No GitHub Pages, todos os seus repositórios publicados ficam no mesmo endereço `SEU-USUARIO.github.io` e conseguem ler o que outro guardou no navegador. Publique ali só sites seus.
- Não conecte a nuvem em computador compartilhado. Se a chave vazar, apague-a no JSONBin e crie outra.

## Backup

Na aba **Dados**:

- **Baixar backup** salva um arquivo `.json` com os treinos e todo o histórico.
- **Importar backup** junta um arquivo desses com o que já está no app.

Serve também para trocar de serviço no futuro.

## Testar no computador

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Depois abra http://127.0.0.1:8765.
