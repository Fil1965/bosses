[English](README.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Português** · [中文](README.zh.md) · [Русский](README.ru.md) · [한국어](README.ko.md)

# Bosses

*Made by [pMingo](https://www.curseforge.com/members/pmingo/projects).*

> *Dedicado ao meu amigo **Katxikamo**. Esta é para ti.*

**Conheça a luta antes do pull. Sobreviva a ela durante o combate.**

O Bosses explica como funciona um combate de chefe — em poucas linhas afiadas, no momento certo, no canal certo. Marque o chefe (ou deixe o addon detectar o início do encontro) e receba o resumo tático: o que o tanque deve vigiar, quem precisa desviar de quê, o que interromper, o que nunca pisar. O addon deixa a base pronta: estrutura e sugestões para cada raid, masmorra e chefe de mundo, prontas para usar sem escrever nada. O ganho de verdade vem por cima: as correções e as explicações que cada jogador — ou cada guilda — acrescentam transformam essa base na tática da sua raid.

## Cobertura — todas as expansões de World of Warcraft

**13 pacotes de dados · ~1.825 entradas de chefe · Espanhol / Inglês / Francês / Alemão / Português (Brasil) / Chinês (simplificado) / Russo / Coreano.** Do Molten Core a Midnight e tudo o que há no meio, mais a linha WoW Forever (Classic+):

| Expansão | Packs | Chefes |
|---|---|---|
| Vanilla | Molten Core, BWL, AQ20/40, Naxxramas, Onyxia + as masmorras clássicas (Gnomeregan, Scarlet Monastery, Maraudon, Uldaman, Zul'Farrak, Sunken Temple SoD, Stratholme, Dire Maul, Scholomance, Zul'Gurub…) | 347 |
| The Burning Crusade | De Karazhan a Sunwell, masmorras heroicas, Zul'Aman | 130 |
| Wrath of the Lich King | Naxxramas, Ulduar, ICC + 11 masmorras, Onyxia, Trial of the Champion | 173 |
| Cataclysm | Firelands, Dragon Soul, BWD + masmorras, remakes de ZA/ZG | 113 |
| Mists of Pandaria | As 5 raids, 9 masmorras, chefes de mundo | 135 |
| Warlords of Draenor | Highmaul, Blackrock Foundry, Hellfire Citadel + 8 masmorras, elites de Tanaan | 91 |
| Legion | As 5 raids, 12 masmorras, 20 chefes de mundo | 147 |
| Battle for Azeroth | Uldir → Ny'alotha, 12 masmorras, chefes de frentes de guerra | 133 |
| Shadowlands | Castle Nathria, Sanctum, Sepulcher + 9 masmorras + Tazavesh + chefes de mundo | 90 |
| Dragonflight | Aberrus, Amirdrassil, Vault of the Incarnates + 9 masmorras + chefes de mundo | 92 |
| The War Within | As raids e masmorras de Khaz Algar | 80 |
| Midnight | Raids, masmorras, lairs e chefes de mundo da expansão atual | 71 |
| WoW Forever (Classic+) | A linha Camelot: City of Dalaran, Excavation Site, Ruins of Lordaeron, Hall of Thanes + 18 masmorras clássicas | 223 |

Cada um dos treze packs acima embarca com **os oito idiomas completos**; um locale só é listado no jogo quando todas as entradas daquele pack estão prontas, então o que você vê é o que funciona.

**Timewalking clássico no Retail? As clássicas cobertas também funcionam lá**: Deadmines, Zul'Farrak, Dire Maul, as duas entradas de Stratholme e a raide Timewalking de Blackrock Depths — cada encontro resolve pelo seu próprio encounter ID, então as explicações chegam com os nomes do remake.

## O que faz

- **Explica o NPC marcado** em poucas linhas telegráficas — um comando, ou totalmente automático ao começar cada encontro (sem timers, sem automação de combate; o modo automático pode ser desativado)
- **Sugestões prontas e corrigíveis** com links de feitiço verificados: cada tópico nomeia a habilidade real, com o link direto no seu chat
- **Seu próprio frame de alerta**: durante o combate o jogo bloqueia o chat de addons, então a explicação completa vive na sua tela — arrastável, fechável (X / ESC), **redimensionável**, recolhível até uma única barra de título, com posição travável, botões de anterior/próximo para voltar às explicações já vistas, e opacidade, altura máxima e tamanho da fonte configuráveis (seção "Frame de alerta" do painel, com a opção de mantê-lo sempre visível em vez de ocultá-lo sozinho após 15 s); fora de combate um botão **"Para o chat"** a compartilha com o grupo, e no modo só frame um botão **"Para o grupo"** a manda para seu chat de raid / instância / grupo / say — além disso mostra o retrato do chefe, um cabeçalho com o encontro em curso e a zona onde você está, e cinco estilos de acento à escolha (dourado, vermelho, azul, verde, violeta)
- **Nomes de feitiços no idioma do leitor**, resolvidos em tempo real na base de dados do jogo (o tooltip mostra a habilidade ao passar o mouse)
- **Escolha inteligente de canal**: raid / grupo / chat de masmorra LFG automaticamente — ou force guilda / local / apenas frame
- **Cabe no limite do chat**: o cliente rejeita mensagens de chat com mais de 255 caracteres, então cada tópico é cortado antes de sair — dividido por fim de frase com o orçamento de 240 bytes no fio (cirílico e CJK incluídos) — uma linha longa escorre em duas partes em vez de morrer em silêncio, mesmo quando o texto é uma das suas notas salvas
- **Botão de minimapa**: dentro de uma instância abre um menu suspenso com cada chefe daquela zona; fora, explica o seu alvo
- **Suas notas sobrepõem a base de dados**: `/bosses + texto` adiciona sua própria linha a qualquer NPC, em qualquer idioma, por personagem
- **Edite qualquer explicação no jogo**: o botão **editar** do frame de alerta (ou `/bosses EDITAR [id]`) abre o editor de notas — adicione links e linhas, reordene ou remova, e com Salvar o frame em uso se atualiza; um NPC sem entrada também aparece no frame, pronto para ser escrito do zero
- Painel de ajustes em **Definições → AddOns → Bosses** — as mudanças aplicam na hora
- **Modo de depuração** opcional que escreve um registro de detecção na sua pasta `WTF`, para que um chefe mudo seja fácil de relatar

## Início rápido

```text
/bosses               explica o NPC marcado
/bosses <id>          explica o NPC com esse id
/bosses + texto       adiciona sua própria linha ao NPC marcado
/bosses !             remove a explicação do NPC marcado
/bosses CANAL auto    saída raid / grupo / LFG (padrão)
/bosses CANAL guild   saída para a guilda
/bosses CANAL local   apenas o seu chat
/bosses CANAL frame   apenas o seu frame de alerta (avisos privados)
/bosses IDIOMA auto|es|en|fr|de|ru|pt|zh|ko   idioma das explicações (auto = segue o seu jogo)
/bosses DEBUG on|off|limpar   registro de detecção em WTF; /bosses LOG [n] exibe as últimas linhas
/bosses EDITAR [id]   abre o editor de explicações (a UI para suas próprias notas)
/bosses ?             ajuda completa
```

**Experimente já:** `/bosses 23576` — Nalorakk, Zul'Aman.

## Instalação

- **CurseForge** — instale o Bosses na página do projeto; o aplicativo CurseForge instala o PMingLib automaticamente como addon próprio.
- **Manual** — extraia o zip de modo que a pasta `Bosses` e os pacotes de dados `Bosses_*` fiquem em `World of Warcraft\_retail_\Interface\AddOns\` (ou na pasta do seu cliente), e instale o [PMingLib](https://www.curseforge.com/wow/addons/pminglib) na mesma pasta.

## Mais recursos

O **projeto do GitHub** acompanhante traz o changelog completo, listas de cobertura e documentação extra: [github.com/Fil1965/bosses](https://github.com/Fil1965/bosses). Faltou um chefe que você quer ver explicado? Tudo é guardado por personagem — me envie o seu `Bosses.lua` salvo e o seu conhecimento entra na próxima versão.

## Bom saber

- O mesmo momento em dois addons: ao entrar na instância, este explica o chefe e **[Kudos](https://www.curseforge.com/wow/addons/kudos)** lembra com quem você jogou da última vez.
- Funciona no **Retail 12.1.5 e 12.1.7 (Midnight)**, **MoP Classic 5.5.4**, **TBC Classic 2.5.6**, **Classic Era 1.15.9** e **WoW Forever (1.60.1, Classic+)**
- Em plena linha com a política de addons da Blizzard: informação sob o seu controle, nunca automação de combate
- **Atualizando do addon antigo Boses?** Copie `WTF\Account\<conta>\SavedVariables\Boses.lua` → `Bosses.lua` (mais a cópia por personagem), recarregue, e suas notas, ajustes e registro de depuração viajam sozinhos

## Mais addons de pMingo

- **[Nas](https://www.curseforge.com/wow/addons/nas)** — saudações automáticas para a sua guilda ao entrar e para o seu grupo, raide ou campo de batalha ao entrar numa instância.
- **[MarcoPolo](https://www.curseforge.com/wow/addons/marcopolo)** — automação de mercadores: vende itens cinzentos, repara equipamento e mantém um estoque de reagentes.
- **[Kudos](https://www.curseforge.com/wow/addons/kudos)** — lembra com quem você jogou em cada instância e raide, com suas avaliações e notas de cada jogador.
- **[Ithildin](https://www.curseforge.com/wow/addons/ithildin-watching-your-group-come-together)** — inspeção da fila do olho do Localizador de Grupos: quais funções faltam, quanto espera cada função e quem já está entrando no grupo.
- **[RepostTracker](https://www.curseforge.com/wow/addons/reposttracker-count-auction-sale-attempts-per-item)** — conta suas tentativas de venda na casa de leilões, item por item: vendido, expirado e cancelado; anuncia o número da tentativa ao anunciar e adiciona o histórico à dica do item.
- **[AutoBlacklist](https://www.curseforge.com/wow/addons/autoblacklist-standalone-remove-leveling-services)** — o bloqueador de spam independente: coloca automaticamente os spammers do chat na lista negra e oculta todas as suas mensagens, sem precisar do BadBoy.
- **[BadBoy_AutoBlacklist](https://www.curseforge.com/wow/addons/badboy-autoblacklist-remove-services-spam-pay-in)** — o mesmo motor de detecção como complemento do BadBoy, para quem já usa o bloqueador de spam do Funkeh.
- **[Gran Ganga](https://www.curseforge.com/wow/addons/gran-ganga)** — lê a casa de leilões e aponta as verdadeiras pechinchas: itens listados abaixo do que um mercador paga (margem exata por unidade, compra direta opcional com confirmação de duplo clique) e candidatos de revenda, com um livro do que cada operação rende.

Nenhum deles precisa dos outros; eles simplesmente convivem na mesma caixa de ferramentas.

## Licença

MIT.
