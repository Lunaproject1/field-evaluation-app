# FIELD EVALUATION APP — ROADMAP, CHANGE LOG E BUG LOG v2.0
**Checkpoint:** 23-11-2026. Integração formal na família LUNA. Roadmap vivo no modelo LUNA Training TUG-16; issues Linear guardam tarefas individuais e decisões.

## Baseline
- [x] v38.52 — Quick Brief aprovado.
- [x] v38.54 — Individual Progress em vista separada no menu lateral.
- [x] v38.55 — pesquisa de callsigns, seleção de datas, gráficos e comparação por exercício. **Utilizador confirmou operacional**.
- [x] Novas normas de governação GitHub + Linear (documentos v2.0, 23-11-2026).
- [ ] SAFE completo da baseline v38.55 — **não executado**.

## Fase 1 — UI/UX Individual Progress (aprovada para desenvolvimento, não para publicação automática)
- [ ] Cabeçalho de perfil e contexto (callsign, número de avaliações, última data, standard).
- [ ] Separadores Overview, Comparison, Exercise Analysis e Report.
- [ ] Cartões: última pontuação, recorde, evolução e estado.
- [ ] Comparação lado a lado de datas selecionadas, métricas brutas e pontos.
- [ ] Responsividade mobile/tablet/desktop, contraste, acessibilidade e não-regressão.

## Fase 2 — Estatística longitudinal (aprovada para desenvolvimento, não para publicação automática)
- [ ] Médias, mínimos, máximos, amplitude e desvio-padrão por exercício e período.
- [ ] Tendência por período com tamanho de amostra e interpretação prudente.
- [ ] Recordes pessoais e data respetiva.
- [ ] Distância aos mínimos Combat/Non-Combat em total e por exercício.
- [ ] Peso corporal em kg e variação percentual, sem juízos normativos.
- [ ] Testar exclusões, incompletos, mudanças de standard/escalão e identidade por callsign.

## Backlog posterior (não aprovado para implementação)
- [ ] Fase 3 — Performance Assessment narrativo e relatórios aprofundados.
- [ ] Comparações agregadas por secção/unidade.
- [ ] Rever identidade estável dos militares além do callsign.
- [ ] Endurecimento do service worker e auditoria de recuperação offline, se testes confirmarem falhas.

## Change log
- **23-11-2026 (integração LUNA):** SOP v2.1 exige GitHub + Linear em cada alteração, com checkpoints, issues, testes, bugs, documentação e continuidade; projeto Linear renomeado para LUNA | Field Evaluation App. Apenas documentação/governação, sem alterações à app. Commit SOP: `1cbd6e4196f4a2c2032d9220af1de45477a04e73`.\n- **23-11-2026:** criado projeto Linear P-TUG-3, quatro documentos de gestão v1.0; após esclarecimento do proprietário, normas antigas são intencionalmente obsoletas, substituídas por SOP/SAFE/Dossier/Roadmap v2.0 no GitHub e Linear. **Sem alterações ao código da aplicação.**

## Bug log
- **Sem novos bugs confirmados nesta operação.**
- **Risco conhecido, por validar:** agrupamento longitudinal por callsign pode misturar identidades coincidentes.
- **Risco conhecido, por validar:** comportamento do SW em HTTP de erro e atualização de cache.
- Riscos não são bugs confirmados; criar issue de bug apenas após reprodução.

## Modelo de release
Versão | Issue | Baseline SHA | Branch/PR | Commit | Alterações | Testes PASS/FAIL/NOT RUN | Dados/migração | Autorização | Publicação | Aceitação | SAFE.

## Modelo de bug
ID | Versão | Ambiente | Passos | Esperado | Observado | Severidade | Impacto | Evidência | Causa confirmada/hipótese | Fix | Teste regressão | Estado.

## Checkpoint de implementação — 23-11-2026 (branch de desenvolvimento)
- **TUG-61 / TUG-62:** código implementado em `feature/tug-61-62-individual-progress`, commit `1c9aa476da8c7fd3825a8ac8a40122cce40dfb60`; app publicada `main` mantém v38.55.
- Fase 1 implementada em branch: perfil do militar, cartões de indicadores, separadores Overview/Comparison/Exercise Analysis/Report, comparação cronológica lado a lado e estilos responsivos.
- Fase 2 implementada em branch: média, mínimo, máximo, amplitude, desvio-padrão populacional, tamanho de amostra, recorde pessoal/data, tendência com 3+ observações, distância aos mínimos por exercício/total e peso descritivo.
- **QA executado:** parse de 5 scripts inline PASS; teste unitário sintético de 3 avaliações para estatísticas/tendência PASS; inspeção de existência do módulo Shooting PASS. **NOT RUN:** testes reais Android/PWA, browser, offline, import/export, sync, regressões completas e SAFE integral. **Estado:** TECH CHECKED, não SAFE.
- **Publicação:** não autorizada; não houve merge nem alteração à aplicação em produção. Aguardar testes de regressão e autorização específica.
- **Bug log:** nenhum bug confirmado neste checkpoint; riscos existentes mantidos.

## Release v38.56 — 23-11-2026
- Autorização explícita do utilizador para publicar e testar imediatamente; PR #1 merged em `main` (`dc638b2c9b96b97ee859d2af790902553c9aee6a`).
- GitHub read-back confirma `index.html` v38.56 e `sw.js` cache v38-56. UI Individual Progress fases 1/2 incluídas.
- QA: sintaxe 5 scripts PASS; estatísticas sintéticas PASS; read-back GitHub PASS. Teste de URL publicada, browser Android, offline, import/export, sync, regressão completa: NOT RUN. **PUBLISHED, NOT SAFE** até validação integral.
- Bug log: sem novos bugs confirmados neste checkpoint.

## Checkpoint 23-11-2026 — TUG-64 / TUG-65
- Structured Individual Performance Report implemented in isolated branch `feature/tug-64-individual-report` commit `953c652150336a4bc709e1db8a73697d25264dd1` (draft PR #2). Five scripts parse PASS; browser/PWA/SAFE NOT RUN. No merge or deployment.
- TUG-65: secure individual training archive and medical report attachments planned; **not implemented**. Requires encrypted storage, secure backup/restore and access controls before accepting third-party health data. Do not put medical data in existing localStorage, sync, Linear or GitHub.
- Bug log: no new confirmed bugs.

## 23-11-2026 — Release v38.57 e política de publicação para testes
- Pedido expresso do utilizador: publicar as alterações solicitadas para teste, sem ficar apenas em ZIP ou PR; atualizar sempre o log GitHub e Linear.
- TUG-64 Individual Performance Report estruturado publicado por PR #2, merge `9d47525c3d56bbbc33273afd75030052769b213a`; index v38.57 e SW v38-57 confirmados em `main`.
- SOP v2.2 e SAFE v2.1 refletem autorização permanente para publicar updates solicitados, exceto alterações destrutivas, sensíveis ou com falhas críticas.
- QA: sintaxe de 5 scripts PASS; verificação estrutural de 5 secções PASS; read-back `main` PASS. Teste de dispositivo/browser, offline, import/export e SAFE completo NOT RUN. Estado PUBLISHED, não SAFE.
- TUG-65 arquivo de relatórios médicos e treinos adaptados permanece pendente, sem guardar dados médicos até segurança adequada.
- Bug log: problema de processo confirmado — entrega anterior apenas em PR/ZIP em vez de publicação de teste. Resolvido por publicação v38.57 e SOP v2.2.

## 23-11-2026 — v38.58 TUG-65 (publicada para teste)
- Âmbito final: sem fotografias, anexos ou relatórios médicos. Mantêm-se notas funcionais de treino por exercício e por avaliação/data, associadas a `exerciseNotes` e `exerciseExcluded` existentes; sem migração.
- Individual Progress > Report: secção Assessment notes & limitations, com data, exercício, estado e botão para abrir/editar a nota da avaliação correspondente.
- Editor de notas: opção explícita de copiar nota de avaliação anterior do mesmo callsign e exercício, com confirmação; **nunca reutiliza automaticamente** nem altera automaticamente a exclusão. Histórico anterior preservado.
- PR #3 merge `a660323bd067d30e52d41354a4cf6ba4fab8a168`; index v38.58 e SW cache v38-58 confirmados em main.
- QA: parse de 5 scripts JS PASS; verificação estática de secção, listeners e cache PASS; read-back main PASS. Testes browser real, Android/PWA, offline, import/export e SAFE integral NOT RUN. Estado PUBLISHED/TECH CHECKED, não SAFE.
- Riscos: agrupamento por callsign não garante identidade única; informação de limitações pode ser sensível, pelo que se deve evitar diagnósticos e usar apenas restrições funcionais necessárias. A app ainda não dispõe de encriptação/autorização clínica específica.
- Bug log: sem novo bug funcional confirmado; testes de regressão pendentes.

## 23-11-2026 — TUG-66 implementação preliminar v38.59 (não publicada)
- PR #5 draft: https://github.com/Lunaproject1/field-evaluation-app/pull/5; código conservador para sincronização Google Sheets, preservação de conflitos, sem tombstones implícitos, read-back por operação, snapshot/backup exportável, SW reforçado.
- Testes sintéticos isolados PASS: bootstrap, cloud-only, local-only, conflito e igualdade. Sintaxe 5 scripts PASS.
- **Bloqueadores SAFE:** sem testes Google reais, dois dispositivos, offline PWA, restore, conflitos resolvidos pela interface, eliminações explícitas propagadas. App publicada permanece v38.58; sem alterações aos dados reais.
- Dossier técnico completo: `docs/SYNC_IMPLEMENTATION_TUG-66.md`. Bug log: falhas S1/S2 mitigadas na branch; restantes riscos abertos e não declarados resolvidos em produção.

## 26-11-2026 — v38.59 TUG-66 — publicação de teste autorizada
- Base publicada: `20b8b5f84d5176a51abef656418ca8d3f0c991b4` (v38.58); continuação da branch `feature/tug-66-sync-safety-v38-59`, PR #5.
- Sync v3: operações causais append-only com operation ID e pais; sem decisão por relógio local, sem deleções por ausência, conflitos explícitos, read-back e retries idempotentes. Histórico legacy divergente exige revisão. IDs inválidos/duplicados e linhas remotas inválidas bloqueiam sync sem descartar dados.
- Delete confirmado em Physical/Shooting/Notes/Registry/Chevrons gera tombstone. Importações e dispositivos vazios não geram eliminações. Na primeira ligação, versões remotas ausentes localmente exigem revisão; não se recuperam automaticamente registos anteriormente apagados.
- Interface Rever com escolha explícita de versão e arquivo local da versão anterior; Backup e Recuperar fazem merge, preservam divergências e protegem eliminações conhecidas. Janelas desatualizadas pedem recarregamento antes de guardar.
- SW: cache v38-59, apenas HTTP OK; fallback HTML apenas em navegação; ativação limpa apenas caches Field Evaluation App e preserva outras apps.
- QA: testes Chromium headless com sessões isoladas e API Sheets/OAuth simulados; ver `QA_v38_59.md` e `tests/sync-v38-59.cjs`. Não foram feitas chamadas à folha real nem restaurados os dois registos apagados pelo utilizador.
- Estado: release para TESTE autorizada explicitamente em 26-11-2026; **não SAFE**, porque OAuth/Sheets reais, Android/tablet físicos e regressão funcional integral permanecem NOT RUN. Aceitação do proprietário pendente. Merge/deploy e SHA final registados no Linear.
- Bug log: corrigidos os riscos de ausência→delete, descarte de pending, relógio como árbitro, read-back ausente, conflitos sem UI e cache transversal. Risco residual: clientes antigos ainda podem escrever protocolo legacy; v3 preserva esses desvios para revisão. Não reverter para v38.58 sem backup, porque clientes antigos não compreendem causalidade v3.

## 26-11-2026 — v38.60 TUG-67 — current exercise restriction
- Base: v38.59 publicada, merge `fb0177d873fdf0a471fc14cb19cb54d7cec72085`; index.html e sw.js publicados confirmados por SHA-256, HTTP 200 e smoke Chromium sem erros. v38.59 permanece TESTED/PUBLISHED, não SAFE.
- Novo controlo manual no Progresso Individual: Current exercise restriction e checkboxes Pull-ups, Push-ups, Sit-ups, 3200m Run. Estado atual por militar, separado das notas/exclusões de cada avaliação. Desmarcar remove o aviso; não altera scores, classificações, datas, notas ou exclusões históricas.
- Indicador clicável em Records, Station, formulário, notas, relatório individual/operacional, Quick Brief, CSV/imagem e vistas vinculadas de Shooting/Registry/Chevrons. Hash `#progress/<identidade>` abre diretamente o perfil correto e funciona após reload.
- Campo opcional `trainingRestriction` nas avaliações físicas existentes: active, exercises, updatedAt, revision. Sem nova chave/folha, sem migração destrutiva; incluído no sync v3, backup/restore e JSON. Editar e duplicar avaliação preserva flag/identidade quando é o mesmo militar. Não se copiam notas históricas nem se excluem automaticamente exercícios.
- Identidade: IDs explícitos + callsign normalizado distinguem homónimos. IDs antigos auto-gerados (`soldier_...`) podem agrupar por callsign + data de nascimento existentes para preservar histórico após mudança de posto/unidade. Sem DOB não se presume equivalência entre IDs diferentes. Correspondências transversais ambíguas não recebem marcador por inferência.
- Não há campo de diagnóstico, fotografia, anexo ou relatório clínico. Trata-se de uma marcação funcional de exercícios. Identidades existentes podem exigir revisão se os próprios IDs de origem estiverem incorretos; não foi feita deduplicação ou associação de dados reais.
- QA e limitações: ver `QA_v38_60.md`; publicação de teste autorizada pelo pedido. Google live, Android/tablet físicos, auditoria de todos os exportadores e SAFE integral continuam pendentes. Aceitação do utilizador separada.
- Bug log (corrigidos durante desenvolvimento): badge cortado na célula Shooting, refresh local após remover marcação, perda de metadados ao recomputar/duplicar avaliação. Testes de regressão respetivos PASS. Sem novo bug crítico aberto nesta entrega.

## Publicação confirmada — 26-11-2026
v38.60 PUBLISHED/TESTED (sintético), PR #6, merge `c68278cdcfc63f7cce168a632ec7c2a64a103757`, implementação `e5433e9d51e6ed888ddad3effcc462ec0b722a01`. Index e SW servidos com HTTP 200 e SHA-256 igual aos ficheiros testados. Smoke Chromium na URL final: versão v38.60, Physical/Shooting e zero pageerror. Total 42 cenários locais PASS. Não SAFE; Google live, Android físico e aceitação pendentes. Linear TUG-67 e dossier atualizados. Sem alterações aos registos reais.

## 26-11-2026 — v38.61 TUG-68 — correção de sobreposição
- Bug v38.60 confirmado pelo proprietário: aviso inline ao lado do nome ultrapassava a célula e sobrepunha a coluna seguinte.
- CSS corrigido: aviso em bloco por baixo do nome, box-sizing border-box, largura 180px limitada à célula e quebra de palavras; altura da linha acompanha o conteúdo. Link para Progresso Individual preservado.
- Base `262f976d7699a3f7700e48b53625e5f4343059c4`. Apenas CSS e versão/cache v38.61; scripts da app byte-idênticos após substituir a versão. Sem alterações aos dados, sync ou scoring.
- QA: 16 cenários da função/layout + 27 sync/PWA PASS. Geometria DOM: nome longo, quatro exercícios, 390/768/1366px e zoom 100/150%; aviso abaixo do nome, contido na célula e sem interseção com a coluna seguinte; link clicável PASS. Ver QA_v38_61.md.
- Estado: TESTED sintético; publicação de teste autorizada pelo pedido. Aceitação e Android físico pendentes; não SAFE integral. PR/commit/deploy final no Linear TUG-68. Sem dados reais nos testes.

## Publicação v38.61 confirmada
PR #7, merge 1bd831ecb53dec32e4d842b3e40dba9c3a59ad39. Index/SW HTTP200 com SHA256 igual aos bytes testados. Smoke Chromium na URL final: aviso contido na célula abaixo do nome, link abre Progresso Individual, zero pageerror. 43 testes locais PASS; aceitação/Android físico pendentes, não SAFE integral.

## 26-11-2026 — v38.62 TUG-69 — fecho com isenções e TOP junto ao nome
- Base 03bd0dd7655dc4d1f74992e8bd3bacca33654bbd (v38.61). Pedido do proprietário: fechar avaliações com exercício isento e manter TOP ao lado do nome.
- exerciseExcluded continua a guardar a disposição explícita por avaliação. Todos os exercícios com resultado válido (zero guardado incluído) ou isenção => Complete; com isenções => Complete (Exempt) / EXEMPT, mesmo quando os quatro estão isentos. Campos em falta continuam pendentes e manualIncomplete é respeitado. Checkbox na estação e no editor de notas; cancelar não guarda. Remover isenção reabre exercício sem resultado ou recupera cálculo do resultado que já existia. Resultados/notas não são apagados ao assinalar isenção; pontos de exercícios não afetados são preservados.
- Fecho não é PASS: os mínimos Combat/Non-Combat mantêm-se. Subtotal de exercícios realizados não é escalado para /400; isenções ficam fora dos rankings, médias e PASS/NOT PASS de quatro exercícios. Relatórios, filtros e progresso usam EXEMPT para distinguir registo fechado de pendência. Rótulo antigo NOT ASSESSED é apresentado conforme novo fluxo sem restauração global/migração de dados.
- Bug adicional corrigido: corrida 00:00 gravada na estação podia obter pontos de topo; agora vale 0 e conta como resultado registado. Zero não representa recorde de tempo de corrida. Corrigidas referências a refresh indisponível nos caminhos de fecho/estação testados.
- Layout: linha flex sem quebra para nome + TOP1/2/3 + estrela, seguida do aviso de restrição. Sem sobreposição e sem colocar TOP depois do aviso.
- SOP2.3 e SAFE2.2 atualizados com a nova distinção entre conclusão e classificação. QA_v38_62.md documenta testes e gates. Não foram tocados dados reais. Publicação de teste autorizada; SAFE físico/Google live/aceitação pendentes.

## Publicação v38.62 confirmada
PR #8, merge 9aeafffc79576254c61b206379d9db2df2e56428; implementação601d82f2e526abbeaa350f3639aa7e8840f47e45. Index/SW publicados HTTP200 com SHA256 igual aos bytes testados. Smoke Chromium live: v38.62, registo legado com isenção mostra Complete (Exempt)/EXEMPT, checkbox correto, zero pageerror. 58 testes locais PASS; Android físico/Google live e aceitação pendentes, não SAFE integral.

## 29-11-2026 — v38.63 TUG-70 / TUG-71 — totais parciais e IMC
- Baseline bb29b24117f5cacee6e51c4851af9557aff22897 (v38.62), confirmada testada e operacional pelo proprietário em 29-11; TUG-69 fechada como USER VALIDATED, sem promoção SAFE integral.
- Live Preview soma os pontos finitos disponíveis com 1/2/3 resultados; apagar um resultado reduz a soma. Campos vazios mantêm null/— e não são transformados em zero. Total parcial é identificado no preview, Records, Station e texto/imagem exportados. Gravar/reabrir/estação preservam o mesmo subtotal; avaliações completas e regras de pontuação mantidas.
- Subtotal numérico não é avaliação concluída: guardas de conclusão acrescentadas a ranking/média/best em Physical e resumos/gráficos Physical do Registry. PASS/recordes/tendências de quatro exercícios continuam a exigir avaliação completa elegível. Preview de edição respeita isenções da avaliação existente.
- BMI/IMC calculado por peso_kg/(altura_cm/100)^2, uma casa decimal, sem classificação clínica. Requer peso e altura válidos da mesma avaliação; idade não é um fator. Ausência/invalidade => —. Mostrado no preview reativo, Records, Station, Individual Progress, relatório e exports CSV/imagem. JSON conserva apenas as medidas de origem; não há valor IMC persistido que possa ficar desatualizado nem mistura de medidas entre datas.
- Não há migração destrutiva ou escrita automática dos dados reais; subtotais antigos pendentes com total null são derivados dos pontos guardados em memória. Totais/pontos históricos completos e Shooting preservados. Sync não alterado.
- SOP2.4 e SAFE2.3 documentam subtotal vs conclusão e IMC. QA_v38_63.md regista testes/gates/limites. Publicação para teste autorizada; aceitação v38.63, Android físico e Google live pendentes. Bug log: total era null até preencher todos os exercícios; corrigido. Guardas preventivas contra subtotal em TOP/média/best. Sem novos bugs críticos abertos.

## Publicação v38.63 confirmada — 29-11-2026
PR #9, merge67e17a86fe24b1844bd23b13f08418ab43749a11, implementaçãoe6238e7355a6f4ff9898b844781da202a4a76890. Index/SW HTTP200 com SHA256 igual aos bytes testados. Smoke Chromium na URL final: total parcial com um exercício, estadoPENDING e BMI80kg/180cm=24.7 reativo; zero pageerror. 76 testes locais PASS. v38.62 aceite pelo proprietário; aceitação v38.63 e Android físico/Google live pendentes, sem SAFE integral.


## 29-11-2026 — v38.64 / TUG-72 — Google simples
Baseline60e888983598761b977f874590e4722ad3dd634c. Ligar Google inicia sync; estado Google ligado independente de diferenças. Backup/Recuperar/Versões guardadas passam para Opções, sem pré-requisitos. Histórico exclusivamente legacy cujo último conteúdo coincide exatamente com o local é reconhecido automaticamente, preservando todas as linhas remotas e todos os heads para edições futuras. Nenhuma escolha automática entre valores divergentes; ausências/eliminação e conflitos reais continuam protegidos e indicados como diferenças pendentes. Outros registos sincronizam. Não se afirma sincronização completa quando existem diferenças. Sem restauração dos dois registos apagados ou acesso a dados reais. Dois cenários sintéticos focados PASS; Android/Google real/aceitação pendentes. Não SAFE integral. Publicação de teste autorizada.


### Publicação v38.64 confirmada
PR10 merged628348478c3aaffaa39816df37fa0faf555f1fe2, implementação807d4d019c02464e453b195643d8c55b20964afd. Index/SW HTTP200 e SHA256 iguais aos bytes testados. Dois cenários locais focados PASS. Conforme pedido, não foram repetidas as suites completas; smoke adicional do browser live NOT RUN. Aceitação/Android/Google real pendentes; não SAFE integral. URL https://lunaproject1.github.io/field-evaluation-app/ . Nenhum dado real alterado.


## 29-11-2026 — v38.65 / TUG-73 — última sincronização automática
Base a04978d553b3f9ef8cbbd912da9a453629f0d59e (v38.64). O proprietário rejeitou a revisão de diferenças e autorizou explicitamente resolução automática. Ordem append de Google Sheets por ID é a ordem válida; não usar relógio local para arbitrar. Pending local ainda não enviado é uma nova escrita; sem pending recebe última versão remota. Retry de operação já presente nunca a reapresenta sobre linha posterior. Read-back continua obrigatório; erro mantém pending. Edição durante fetch permanece pendente e não é substituída.
Tombstone remoto impede cópia antiga não informada de ressuscitar registo; Delete explícito continua a criar intenção antes da remoção. Ausências protegidas por v38.64, incluindo first-connection-review sem local, são preservadas na migração e não restauradas. Não inferir delete cloud de dispositivo vazio; novo dispositivo sem essas ausências recebe latest remota. Ausência histórica sem tombstone não prova eliminação global; não fabricar eliminações para IDs desconhecidos. Dois registos anteriormente apagados não foram acedidos/restaurados e ausências já registadas continuam protegidas.
Removeu-se interface de revisão e escolha de versões. Backup/Recuperar opcionais permanecem em Opções. Arquivo imutável de migração, snapshot inicial e cópias automáticas locais preservam estado anterior; linhas Google nunca são apagadas. Sync atualiza coleções/listas em memória sem reinicializar módulos nem perder campos com ID editados. Physical/Shooting/Notes/Language expõem apenas refresh próprio. Regras de avaliação e schema A:G preservados; G mantém 3:{op,parents} com policy adicional compatível. Promos/settings mantêm âmbito anterior fora de sync.
Dois cenários sintéticos Chromium PASS (atualização/concorrência/legacy/erro-retry/edição em fetch/draft/UI; eliminação/cópia antiga/dispositivo novo/migração de ausência). Sem Google real/dados reais. Aceitação/Android/Google real pendentes; não SAFE integral. Publicação de teste autorizada por Ok faz. Bug da revisão excessiva resolvido por política solicitada; nenhum novo bug crítico nos cenários executados.


### Publicação v38.65 confirmada — 29-11-2026
PR11 merged5ddabadaba89944f5f522fa8f02a67c221eea38f; implementaçãoc2b3dcc9886fb5cc4a2717412db2c3df1864d0ac. Index/SW HTTP200 e SHA256 iguais aos bytes testados. Dois cenários focados Chromium PASS, sem revisão ou reload no fluxo testado. 9/9 blobs verificados. SOP2.5/SAFE2.4 refletidos e read-back Linear confirmado. Aceitação/Google real/Android físico pendentes; smoke adicional live NOT RUN conforme limite de testes; não SAFE integral. Nenhum dado real acedido. URL https://lunaproject1.github.io/field-evaluation-app/ .


## v38.66 — TUG-74 — 29-11-2026
Base ab05d9d (SHA completo ab05d9d31d5116a65382036a8d5094b40ecbeaa4), v38.65. Campo readonly BMI/IMC no New Record, após altura; atualiza com o mesmo cálculo do preview (peso/altura válidos, uma casa decimal), — sem medidas. Edição/limpeza usam updatePreview existente. Sem campo derivado persistido, sync/scoring/Shooting intactos. Um cenário Chromium focado PASS: visibilidade, readonly, reatividade, valores ausentes, editar e limpar; sem pageerror. Publicação para teste autorizada; aceitação/Android pendentes, não SAFE integral. Bug log: falta de IMC no formulário corrigida; nenhum novo bug encontrado no cenário executado.


Publicação v38.66 confirmada: PR12, merge ecefc375dac7fc623e225d2a0538e1e3b9da865f, implementação b035ac2463e0384446b64fd40e6d7c5137f407c3. Index/SW HTTP200 SHA256 iguais aos bytes testados; um teste focado PASS. Aceitação/Android pendentes; não SAFE integral. URL https://lunaproject1.github.io/field-evaluation-app/ .


## 02-12-2026 — v38.67 / TUG-75 — acesso offline fiável
Base43eff07a1a36a8f7a24092b65bedd88a75af191f (v38.66). Reproduzida falha: Google externo pendente mantém window.load incompleto; SW anterior ainda não registado e reabertura offline falha. Correção: registo SW imediatamente no head, fontes opcionais sem bloquear scripts, indicador Offline pronto só após shell atual em cache e worker ativo a controlar a página. Observação de estados installing/waiting/active garante confirmação também na atualização de instalações antigas.
Cache v38-67: shell index.html é obrigatório, validado por MIME/título da versão e guardado como root+index canónicos; ícone/manifest opcionais não bloqueiam shell. Navegação com timeout3s e fallback do shell também em erro HTTP; URLs com query abrem offline. Fetch fica limitado à origem/pasta da app e recursos locais conhecidos, nunca Google/Sheets nem outras apps. Atualização só ativa após shell completo; limpeza limitada a caches field-eval-*; localStorage/IDs/sync/scoring intactos. Google continua a exigir internet apenas para sincronizar, não para abrir ou registar.
Dois cenários Chromium com service workers reais PASS: (1) reprodução da baseline, externos pendentes e ícone404, abrir offline por URL com query, IMC, guardar, navegar Physical/Shooting, reload com ID preservado; (2) update do SW v38.66, dados/cache de outra LUNA preservados, fallback503, terminar processo Chromium, reiniciar com mesmo perfil sem rede e editar/reabrir registo. Sem Google/dados reais. Script principal idêntico exceto versão. Android físico/aceitação pendentes, não SAFE integral. Publicação de teste autorizada. Bug log: offline bloqueado por inicialização tardia corrigido; readiness em upgrade corrigida; nenhum novo bug crítico nos cenários finais.


### Publicação v38.67 confirmada — 02-12-2026
PR13, merge3fb68c1faee38751e2617032f55b5cd556f1a9bf, implementação5a98731ad2f5207d7f91576f03b8db7a35087626. Index/SW HTTP200 SHA256 iguais aos bytes testados. Dois cenários Chromium com SW reais PASS; restart offline e persistência de registos confirmados. 8/8 blobs GitHub verificados; SOP2.6/SAFE2.5 read-back Linear confirmado. Sem dados reais. Android físico/aceitação pendentes; não SAFE integral. Smoke adicional live NOT RUN para respeitar dois cenários focados. URL https://lunaproject1.github.io/field-evaluation-app/ . Abrir uma vez com internet até Offline pronto no mesmo navegador/perfil, depois abrir/usar offline.


## 07-12-2026 — v38.68 / TUG-76 — hierarquia visual na imagem Physical
Base ea81a77c7d72d64b021a2a53ea318a02904e8cec (v38.67). Export PNG distingue TOP1/2/3 em distintivos escuros ouro/prata/bronze separados; nome em negrito escuro com quebra calculada antes de desenhar, sem concatenar prefixos ou restrições. Marcador âmbar RESTRICTED junto ao valor do exercício afetado, EXEMPT roxo independente quando avaliação tem isenção. Restrição atual não altera resultado/pontos. Se colunas afetadas não forem exportadas ou limitação for geral, badge separado abaixo do nome retém informação, nunca texto corrido.
Classification na imagem usa resultado do standard existente: PASS verde, NOT PASS vermelho (também no TOP), EXEMPT roxo, PENDING âmbar e INCOMPLETE neutro. Combat performance bands/standards/pontos e dados guardados permanecem inalterados. Filtros/ordem/ranking/elegibilidade/seleção de colunas e limites PNG mantidos. Linhas têm altura dinâmica conforme nome/badges/notas, com legendas a distinguir limitação de isenção.
Dois cenários Chromium com PNG descarregado PASS: score com TOP1/2/3, nomes longos, restrições por coluna, PASS/NOT PASS no pódio e EXEMPT/PENDING; results com pesquisa e subset de colunas, fallback de restrições ocultas, isenção e limites de texto. Conteúdo de localStorage físico idêntico antes/depois; nenhum pageerror. Comparação estática: todo o código fora de exportTableImage idêntico exceto versão; SW apenas versão/cache. Sem dados reais/imagem do utilizador nos artefactos. Publicação de teste autorizada; aceitação/Android físico pendentes, não SAFE integral. Bug log: concatenação de texto e falta de destaque da classificação em TOP corrigidas; nenhum novo bug encontrado nos cenários executados.


### Publicação v38.68 confirmada — 07-12-2026
PR14, merge9ce47d0739468bbf882cd359f07508427e85a515, implementaçãof702317a43e79af4b9614d1d7edf55920f0904af. Index/SW HTTP200 SHA256 iguais aos bytes testados. Dois cenários Chromium PNG PASS; 6/6 blobs GitHub verificados. Sem dados reais; aceitação/revisão visual Android pendentes, não SAFE integral. Smoke adicional live NOT RUN para respeitar dois testes focados. URL https://lunaproject1.github.io/field-evaluation-app/ .


## 07-12-2026 — v38.69 / TUG-77 — preview antes do download
Base2b62a6469e647eb308ec8d4b1d85ba3516941673 (v38.68), export visual validada pelo proprietário e TUG-76 Done. Pedido explícito permite preview dentro da app, sem preview no chat. Export Selected Image gera o mesmo PNG aprovado e mostra modal local com Fit to width, 100%, zoom1–200% e scroll; só Download Image inicia download. Esse botão usa exatamente o mesmo Blob da preview, sem regenerar tabela/filtros. Back to columns mantém seleção; editar colunas e confirmar gera nova imagem. Fechar/Escape/backdrop não descarrega e liberta URL temporário; pedido cancelado durante geração não abre preview tardia. Controles de foco/scroll e erros preservam acesso às opções.
Correção adicional encontrada no teste offline: indicador ainda comparava cache fixa field-eval-v38-67; agora deriva o nome esperado de APP_VERSION, evitando espera indefinida ao atualizar a versão. SW mantém algoritmo e só muda versão/cache/título esperado. Desenho PNG da v38.68 estático idêntico, sem alterações de dados/scoring/sync.
Dois cenários Chromium PASS: preview sem download automático, zoom/fit, voltar mantendo colunas, modificar seleção, PNG descarregado com SHA256 idêntico ao Blob da preview, Escape/URLs revogados/dados intactos; mobile390px com SW real/reload offline, zoom/scroll/fit, download offline idêntico e seleção vazia validada. Sem dados reais/rede Google. Publicação de teste autorizada; aceitação Android físico pendente, não SAFE integral. Bug log: referência fixa do indicador offline corrigida; nenhum novo bug nos cenários finais.


### Publicação v38.69 confirmada — 07-12-2026
PR15, mergea84d91a521b38d095837862fa2cde6a4ed31c298, implementaçãoc92c627f9ce3513849edd2e61ad80a95e3f4a45a. Index/SW HTTP200 SHA256 iguais aos bytes testados. Dois cenários Chromium PASS, preview/download offline e PNG idêntico confirmados; 7/7 blobs verificados. SOP2.7 read-back Linear confirmado. Sem dados reais; aceitação Android físico pendente, não SAFE integral. Smoke adicional live NOT RUN para respeitar dois testes focados. URL https://lunaproject1.github.io/field-evaluation-app/ .


## 08-12-2026 — v38.70 / TUG-80 — barra tablet responsiva
Baseline1b649e6/v38.69. Sobreposição reproduzida: Sincronizar right1320 e Offline right1154 fora do viewport1024. Topbar fixa58px/flex sem wrap não acomodava controlos dinâmicos. Corrigidos flex-wrap/min-width/white-space dos grupos, botões com largura preservada e altura automática. ResizeObserver isolado mantém --topbar-h igual à altura real para main/sidebar/sticky, incluindo opções abertas, mudança módulo/scale e rotação. Removido apenas pill de sessão superior S42; seleção sessão/unidade/valores dos formulários preservados.
Dois cenários Chromium PASS:36 combinações viewport/scale/módulo, labels longos, connect/sync comOAuthstub/backup/offsets/S42 preservado; SWv38.70 real/Offline pronto/reload offline/Sync offline/options/rotação/navegação/dados sintéticos idênticos. Todos scripts anteriores byte-idênticos exceto versão; novo observador separado, SW apenas cache/versão. QA completo PASS/NOT RUN/N/A em docs/QA_v38_70.md. Sem dados reais ou novos bugs finais. Falhas intermédias de montagem do patch/harness corrigidas antes de commit e registadas no QA. Publicação autorizada SOP2.3, em preparação; aceitação Android físico/Google real/regressão ampla pendentes, não SAFE integral.


### Publicação v38.70 confirmada — 2026-12-08 / TUG-80

PR #16 merged: 0540722f194d6696181a39b45a9fd6654a7952a5; implementação a8bd2b0137ed2a21e8157c3390035564d8d4d94b. GitHub Pages run 48080382154 concluído com success. Read-back HTTP dos dois ficheiros igual byte a byte ao código testado: index.html SHA-256 c6a0e77840e9b6c513a086b57ec4f7e1f561dd8a7be448ee59fbdd061041128d; sw.js SHA-256 f459076b74df6e051f257fa9abfa8d1e09732f7df2a14da416f3c5dfafc39e2a.

Barra responsiva, Offline e Sincronizar acessíveis sem sobreposição, indicador S42 removido apenas do topo. Dois cenários focados PASS, incluindo 36 combinações de layout e reload offline real com service worker. Publicada em https://lunaproject1.github.io/field-evaluation-app/ . Falta aceitação no tablet Android do utilizador; OAuth/Google real não testado. TUG-80 permanece In Progress; sem promoção SAFE. Este checkpoint substitui a indicação anterior de publicação pendente.


## 08-12-2026 — v38.71 / TUG-80 — barra numa só linha
O utilizador rejeitou a altura da v38.70. Baseline c21b40b/v38.70. Header fixo58px, separadores/Offline/Sincronizar/Opções na mesma linha. Ações secundárias movidas como nós existentes para menu overlay: Quick Note/Task, escala, full screen, temas, estadoGoogle, ligaçãoGoogle, backup/recuperação. Menu abre sem alterar altura, fecha por Escape/clique exterior. S42 continua ausente apenas do topo. Identidade PWA/modelos/dados/scoring/sync/export mantidos; scripts anteriores byte-idênticos exceto versão, um script isolado de apresentação acrescentado; SW só versão/cache.
Dois cenários Chromium158 PASS:36 combinações360/768/1024/1440 × normal/large/xl × Physical/Shooting/Notes, altura58px multiplicada apenas pelo zoom, centros na mesma linha, sem sobreposição/fora viewport; menu/GoogleOAuthstub/backup acessíveis, dados intactos; SWv38.71 real, Offline pronto/reload offline, sync offline, menu e rotação sem aumento da barra. Sem dados reais/redeGoogle. Falhas iniciais de ambiente Chromium e ordem de retângulos no teste corrigidas; nenhum defeito final encontrado. Publicação de teste autorizada SOP2.3; aceitação Android/Google real pendentes, sem SAFE.


### Publicação v38.71 confirmada — 08-12-2026 / TUG-80
PR17; implementação fdf8e2756b2e031590dc82d9be1503aa1ce2a406; merge8bc31e3b2b6925aaca84e99c8b07ce12efd33430. Pages run48085126010. Read-back HTTP index/SW igual aos ficheiros testados: SHA256 index0e769e3a1d90ab4c7add0963e7544a56902ca2eca97a31fecced61c062001b6b; SWfb5fd34c41cd8b07cc91440a0627441537d978725584e3a651c30ca5fbc8421e. Barra58px numa linha; menu flutuante não aumenta altura. Dois cenários focados PASS. Falta aceitação do tablet físico; Google real não testado. TUG-80 In Progress, não SAFE. Substitui o estado anterior de publicação pendente. URL https://lunaproject1.github.io/field-evaluation-app/ .


## 15-12-2026 — v38.72 / TUG-86 — planos de treino ligados à pessoa
Base6acd3fe9eb43fcce0be64e7fd552b0431c720dbd (v38.71, barra compacta preservada). Training plans no Progresso Individual abre lista da identidade selecionada, com In force/Upcoming/History. Novo plano tem pessoa pré-selecionada, título, data ou período, conteúdo offline, objetivo/observações opcionais, link original http(s) opcional e avaliação associada opcional. Pessoa/avaliação ligadas por IDs/chaves do agrupamento existente, não só callsign; Notes também permite selecionar pessoas do Registry e reabrir planos cujo registo de origem já não existe. Associação de avaliação guarda data/sessão e botão Open assessment regressa à data selecionada; referência ausente fica visível sem recriar avaliações.
Dados usam Notes.noteSubtype=training_plan e reportData schema1, dentro de fieldapp.notes.records: sem nova chave/backend/migração destrutiva. Normalização/backup/import/sync atuais conservam conteúdo/metadados. Revise plan cria novo ID com supersedesId; original permanece intocado e aparece como Previous version. Arquivar é reversível, preserva histórico e mantém cartão aberto. Plano em vigor é derivado das datas e arquivo/revisões; não significa treino realizado. Um plano sem fim aplica-se só à data inicial, não indefinidamente.
Notes → View Training plans reúne os planos, pesquisa por nome/título/conteúdo/metadados e datas de sobreposição. Planos têm cartões próprios também na lista/timeline, sem quick-edit/checklists que alterem o original. Instruções com [ ] não entram em Open Tasks. Metadados do link são escapados; só http(s), sem credenciais, e link externo é sempre online. Não há anexos PDF/Word nesta fase, o texto principal fica na app. Guardar usa leitura atual/validação e escrita antes de atualizar memória; erro mantém formulário. Refresh de sync não fecha formulário com alterações pendentes.
Dois cenários Chromium PASS: criar/rever/histórico/validar datas e links/conteúdo escapado/arquivar/voltar à avaliação/identidade igual de nome isolada/pesquisa/datas, sem mudar notas comuns ou Physical; SW real/reload/criação offline/ID persistido/pending, export/import Notes exato com lineage/metadados, Sheets simulada/read-back/novo dispositivo recebe plano. Sintaxe de todos scripts/SW PASS. Sem Google/dados reais. Publicação de teste autorizada; aceitação Android/Google real/regressão integral pendentes, não SAFE integral. Bug log: nenhum novo bug crítico final; ajuste de arquivo mantém contexto do cartão. Falhas intermédias do harness por seletores duplicados/cartões fechados/tabNotes oculto corrigidas antes de commit, sem versão falhada publicada.


### Publicação v38.72 confirmada — 15-12-2026
PR18, mergeac78e72f3a505495b5038812f6a38ce3be45665e, implementaçãoc00b22f7a2959ea5655bd1b5a07116997d6a592a. Index/SW HTTP200 SHA256 iguais aos bytes testados. Dois cenários Chromium PASS; 8/8 blobs GitHub verificados, SOP2.8/SAFE2.6 read-back Linear confirmado. Sem dados reais. Aceitação Android/Google real pendentes, não SAFE integral. Smoke adicional live NOT RUN para respeitar dois cenários focados. URL https://lunaproject1.github.io/field-evaluation-app/ .

## v38.73 — TUG-87 — 15-12-2026
Corrigida regra antiga max-width900 que escondia sidebar sem alternativa. Sidebar fixa quando largura efetiva >=740; botão Menu e painel deslizante abaixo, considerando zoom/rotação. Mesmos atalhos/handlers; barra superior de58px numa linha; fechar/Escape/exterior/foco/teclado e scroll restaurados. Timers, Progresso Individual/planos e Notes acessíveis offline. Sem alteração de dados, scoring, sync ou módulos.
Baseline e23872e30916a07aa7b2a3bdf4dd841412baea30 v38.72. Dois cenários Chromium PASS (tests/sidebar-v38-73.cjs); QA_v38_73.md com checklist revista. Android físico/aceitação pendentes; TESTED, não SAFE integral. Publicação de teste autorizada. Rollback: baseline38.72 sem migração, mas perde correção de navegação. Bug confirmado corrigido; nenhum novo bug observado nos cenários.


### Publicação v38.73 confirmada — 15-12-2026
PR19 merge179c71faae1169d89f65fb34eb7ce4aaa53f4f0d; implementação80f698e32ff6bc43edee45c1a4779c8615733ec7. Index/SW HTTP200 com SHA256 idêntico aos bytes testados. Dois cenários focados PASS;8/8 blobs confirmados; SOP2.9/SAFE2.7 read-back Linear confirmado. Sem novos bugs observados. Android físico/aceitação pendentes, não SAFE integral. Smoke live adicional NOT RUN. https://lunaproject1.github.io/field-evaluation-app/

## v38.74 — TUG-88 — 15-12-2026
Sidebar: Menu alterna esconder/mostrar em ecrã largo, botão Esconder barra no painel, preferência local fieldapp.ui.sidebarHidden; ecrã estreito mantém drawer acessível. Timers em dropdown nativo, contagem continua recolhida e atalho reabre. Best Score mostra nomes empatados da mesma seleção elegível já usada (todas sessões), atualizados pelo render após alterações/sync; textContent seguro. Sem alterações a scoring/dados/sync/relatórios/Shooting.
Base fe8ab830239fd97c53460c623e55a358adba372a v38.73, menu confirmado pelo utilizador. Dois cenários focados em tests/space-timers-best-v38-74.cjs; QA_v38_74.md. Publicação de teste autorizada; Android físico/aceitação pendentes, não SAFE integral. Rollback38.73 sem migração (preferência nova é opcional). Nenhum novo bug observado nos cenários.


### Publicação v38.74 confirmada — 15-12-2026
PR20 merge 5d059d2c75ec8e1d0f58177b41206cd487ca8eb9; implementação 6a8da841e617662ee6b8c4bd2390e461bc4aeb2e. Index/SW HTTP200/SHA256 iguais aos bytes testados. Dois cenários focados Chromium158 PASS,6/6 blobs confirmados. Sem novos bugs observados, registos reais não acedidos. Android físico/aceitação pendentes, não SAFE integral. Smoke live adicional NOT RUN. https://lunaproject1.github.io/field-evaluation-app/

## v38.75 — TUG-89 — 15-12-2026
Planos individuais aceitam até8 imagens JPG/PNG/WebP (até12MB por ficheiro de entrada), texto opcional se houver imagem. Otimização local: lado máximo3200px, JPEG0.90/0.82, até2MB final; dimensões menores preservadas. Botões abrir, ajustar,100% e download no plano/Notes/editor; consulta offline sem links externos. Revisões preservam os originais, remover imagem só afeta nova revisão. Erros de armazenamento/conversão mantêm editor.
Assets imutáveis por SHA256 em IndexedDB, refs reportData.images; binários não entram em localStorage/snapshots/pending. Backup Notes inclui imagens referidas; backups completo/sync incluem todos assets locais, import valida formato/hash/decode/refs antes de notas. Sheets usa nova key fieldapp.plan.images.v1, chunks28000chars, upload/read-back antes das notas e download íntegro antes de sucesso. Versões antigas ignoram chunks e preservam refs mas só38.75+ abre imagens; dados antigos sem imagens continuam válidos. Sem garbage collection automática: imagens históricas/snapshots preservadas.
Base3aacc4b31aac2ae95d6d480fae20a014159c523f v38.74 confirmada pelo utilizador. Dois cenários focados PASS em tests/plan-images-v38-75.cjs; QA_v38_75.md. Sem novo bug observado nos cenários; sem dados reais/Google real. SOP3.0/SAFE2.8 atualizados. Publicação teste autorizada; aceitação Android/legibilidade das imagens reais pendentes, não SAFE integral. Rollback38.74 preserva refs/IndexedDB mas deixa de abrir/exportar/sincronizar imagens: exportar backup completo38.75 antes de eventual rollback.


### Publicação v38.75 confirmada — 15-12-2026
PR21 merge e908ca01121ca524f25ece462d396785487fe746; implementação 4b8c12a3d2673f46ec4cd232e2f3fb57215427d8. Index/SW HTTP200/SHA256 iguais aos bytes testados. Dois cenários focados Chromium158 PASS,8/8 blobs confirmados; SOP3.0/SAFE2.8 read-back Linear confirmado. Sem novos bugs observados/sem dados reais. Android físico/legibilidade real/aceitação pendentes, não SAFE integral. Smoke live adicional NOT RUN. https://lunaproject1.github.io/field-evaluation-app/

## v38.76 — TUG-90 — 15-12-2026
Bug reportado38.75: The source image could not be decoded ao adicionar plano. Imagem original não fornecida; causa do ficheiro específico por confirmar. Limitação confirmada: decoder único createImageBitmap, sem alternativa. Correção: ler bytes e detetar assinatura JPEG/PNG/WebP sem depender do MIME/nome; normalizar Blob, fallback FileReader+HTMLImageElement com timeout/cleanup tanto em upload como validação/backup/sync. HEIC/HEIF/AVIF e ficheiro inválido têm instrução clara; draft mantido. Sem novos codecs remotos, sem alterações de schema/hash/refs/compressão/sync/scoring.
Base805aa78af1c0ce0351e37816e8e38c210e9f9c14. Dois cenários focados em tests/image-decode-v38-76.cjs, native bitmap forçado a rejeitar; JPEG/PNG/WebP MIME ausente/errado, erro/corrupto/HEIC,guardar/revisão/offline/backup/import/sync. SOP3.0/SAFE2.8 revistos em QA_v38_76.md. Publicação teste autorizada; imagem original/Android físico/aceitação pendentes, não SAFE integral. Rollback38.75 não altera dados mas repõe limitação do decoder.


### Publicação v38.76 confirmada — 15-12-2026
PR22 merge 6ef9d129254f290cd5ad1cdae0fc2dc0c242aaeb; implementação 3f088adf5658b6f51064b9ebb15e85e1b64bfd14. Index/SW HTTP200/SHA256 iguais aos bytes testados. Dois cenários focados Chromium158 PASS,6/6 blobs confirmados. Sem dados reais. Ficheiro original/Android físico/aceitação pendentes; causa específica do ficheiro não confirmada, não SAFE integral. Smoke live adicional NOT RUN. https://lunaproject1.github.io/field-evaluation-app/

## v38.77 — TUG-91 — 15-12-2026
Incidente TUG-90 reaberto: utilizador confirma que38.76 continua a falhar. Nova screenshot mostra erro no file.arrayBuffer antes de decode; decoder fallback anterior não resolveu o caso real. Leitura agora FileReader.readAsArrayBuffer primeiro, Blob.arrayBuffer opcional depois; timeout/cleanup e nome seguro do erro. Input mantém-se habilitado durante leitura (aria-busy/guard de clique), evitando depender de token de ficheiro com controlo desativado; causa específica do provider/dispositivo ainda não confirmada. Rascunho preservado e leitura recusada dá orientação Downloads. Sem alterações de schema/hash/imagens guardadas/compressão/sync/scoring.
Base016d65099d68ac171cdfea69384ded799118b181. Dois cenários focados PASS em tests/file-reader-v38-77.cjs: File.arrayBuffer indisponível e bitmap rejeitado, FileReader/read-refusal/draft/retry, imagens/guardar/offline/backup/import/sync. SOP3.0/SAFE2.8 revistos em QA_v38_77.md. Origem confirmada Proton Drive; ficheiro original/Android físico e aceitação pendentes; incidente real permanece aberto, não SAFE integral. Publicação teste autorizada. Rollback38.76 sem migração mas repõe dependência da leitura falhada.


### Publicação v38.77 confirmada — 15-12-2026
PR23 merge b47fdba52cad6db87f5d6247a3119217e474a7c2; implementação b8c25c4d199bad07c85d2decffaf1f037be6ce1b. Index/SW HTTP200/SHA256 iguais aos bytes testados. Dois cenários focados Chromium158 PASS,6/6 blobs confirmados. Utilizador confirma origem Proton Drive: erro de acesso à referência entregue ao navegador; causa específica do provider por confirmar. Orientado a descarregar primeiro para Downloads e selecionar cópia local. Integração/provider Proton real e ficheiro original não testados. TUG-90 continua aberto até confirmação; não SAFE integral. Smoke live adicional NOT RUN. https://lunaproject1.github.io/field-evaluation-app/

## v38.78 — TUG-92 — 15-12-2026
Utilizador confirma imagens funcionam38.77: TUG-90/91 USER VALIDATED. Novo bug: quota exceeded ao setItem fieldapp.sync.v3.recovery.automatic.* impede sync. Causa confirmada: cópia completa dados/meta/cloud em localStorage, limite10 só depois da nova gravação. Correção: cópias rotativas em IndexedDB fieldapp.syncRecovery.v1; migrar cada raw antigo com commit/read-back exato antes de remover só chave automática correspondente, depois rotação10. Snapshot inicial, migração, pending, avaliações, assets e outras apps intactos.
Novo snapshot antes da reconciliação contém dados/meta e último head por registo (histórico append remoto preservado), confirmado antes de continuar. Cópia nova fica retida mesmo com relógio recuado. Falha arquivo/IDB não autoriza sync nem perde original; reload de meta após await conserva edições concorrentes. Backups completo/sync exportam/importam syncRecovery; journal não volta a duplicar binários/cópias grandes no localStorage após assets/cópias já duráveis.
Base5e08df89a7fb24c5fe0344f31ada0357371909f3. Dois cenários focados PASS em tests/sync-recovery-v38-78.cjs: quota real/migração byte-exata/rotação/sync com imagem, backup/import, falhaIDB mantém original/retry/falhaarchive sem falso sucesso. SOP3.1/SAFE2.9 e QA_v38_78.md. Sem novo bug observado nos cenários; Google real não acedido. Publicação teste autorizada, Android físico/aceitação pendentes, não SAFE integral. Rollback38.77 conserva cópiasIDB mas não as inclui em backup; exportar completo38.78 antes de rollback e não repetir versão com quota.


### Publicação v38.78 confirmada — 15-12-2026
PR24 merge 7f6bba3bb97172f9aeb1f49df2557d96118eb03b; implementação 9cbcc499cac19ec7dc6f6b3c272f6b376acc90ad. Index/SW HTTP200/SHA256 iguais aos bytes testados. Dois cenários focados Chromium158 PASS (quota LS real + falhas IDB/backup/retry),8/8 blobs confirmados; SOP3.1/SAFE2.9 read-back Linear confirmado. Sem dados reais. Android físico/aceitação pendentes, não SAFE integral. Smoke live adicional NOT RUN. Imagens38.77 confirmadas pelo utilizador. https://lunaproject1.github.io/field-evaluation-app/
