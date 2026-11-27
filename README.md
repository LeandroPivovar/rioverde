# Rio Verde Poços Artesianos

Site institucional estático (HTML/CSS/JS, sem build). Os arquivos publicados ficam em `dist/`.

## Páginas

| URL | Conteúdo |
|---|---|
| `/` | Início: hero, empresa, serviços, estrutura, diferenciais, projetos (galeria com ampliação), unidades com mapas, Instagram, contato com formulário para o WhatsApp, dúvidas |
| `/servicos/perfuracao-de-pocos-artesianos/` | Perfuração de poços artesianos |
| `/servicos/perfuracao-de-pocos-semiartesianos/` | Perfuração de poços semiartesianos |
| `/servicos/manutencao-e-limpeza-de-pocos/` | Manutenção, limpeza e desobstrução |
| `/servicos/instalacao-de-bombas-e-tubulacoes/` | Bombas e tubulações |
| `/servicos/outorga-e-regularizacao-de-pocos/` | Outorga e regularização |
| `/servicos/pocos-de-monitoramento-para-postos-de-combustiveis/` | Poços de monitoramento |
| `/servicos/rebaixamento-de-lencol-freatico/` | Rebaixamento de lençol freático |
| `/servicos/perfuracao-de-malha-de-aterramento/` | Malha de aterramento |
| `/unidades/rio-verde-go/` | Matriz em Rio Verde - GO |
| `/unidades/montividiu-go/` | Filial em Montividiu - GO |

Cada página tem título, descrição e dados estruturados (schema.org) próprios.

## Vercel

Importar a raiz do repositório com framework **Other**. O `vercel.json` define a saída `dist`, sem build nem instalação, com `cleanUrls` e barra final.

## Dados usados

| Campo | Valor | Fonte |
|---|---|---|
| Nome e slogan | Rio Verde Poços Artesianos, "Facilitando o acesso à água" | Logo e portfólio |
| Experiência | Mais de 35 anos; centenas de poços perfurados com sucesso | Portfólio |
| Serviços | Os oito serviços do briefing | Briefing e portfólio |
| WhatsApp principal | (64) 99320-1122 (Larissa, Eng. Civil) | Portfólio e Google |
| WhatsApp | (64) 99900-1910 (Juarez, Eng. Civil) | Portfólio |
| Matriz | Av. Irará, s/n, Quadra K, Lote 2, Cidade Empresarial Nova Aliança, Rio Verde - GO, 75913-224. Aberto 24 horas. Nota 5,0 (6 avaliações) | Perfil no Google Maps |
| Filial | Av. Rio Verde, s/n, Centro, Montividiu - GO, 75915-000. (64) 99293-0299 | Perfil no Google Maps |
| Instagram | @rioverdepocosartesianos | Briefing |

## Pendências e itens a confirmar

- **E-mail:** não informado no portfólio nem no Google; o campo foi omitido.
- **Horário da filial de Montividiu:** o Google não mostra um horário claro; foi omitido.
- **Fotos:** vêm do portfólio em PDF (recortadas das artes) e do perfil da empresa no Google. As fotos do portfólio têm resolução baixa (cerca de 500 px de largura). Por isso, a abertura usa a foto da sede, que tem resolução maior, e não uma perfuratriz. Com fotos originais em alta resolução, dá para colocar uma perfuratriz na abertura.
- **Origem das fotos do Google:** confirmar que as fotos da sede e dos poços foram enviadas pela própria empresa.
- **Analytics e Search Console:** o `<head>` de cada página tem um comentário indicando onde colar o snippet do GA4 e a meta de verificação.
- **Sitemap:** depois de definir o domínio, gerar o `sitemap.xml` com URLs absolutas e acrescentar a linha `Sitemap:` no `robots.txt`.
- **Instagram:** a seção traz um botão para o perfil. Exibir as publicações exige integração com a API da Meta.

## Direção visual (Taste)

Engenharia de perfuração: azul-marinho predominante, verde institucional nos botões e destaques, azul-água nos detalhes.
Títulos em Barlow Condensed e textos em Instrument Sans. O logo original fica sobre uma placa branca, sem alteração.
O cabeçalho é fixo e ganha fundo azul-marinho ao rolar. A abertura segue o padrão obrigatório Aroe.
