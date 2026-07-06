---
agent: speckit.converge
---

# Princípios de Clean Code para Projetos Simples e Pequenos

Este projeto deve se manter pequeno e simples. Ao escrever ou refatorar código, siga estritamente os seguintes princípios focados em Clean Code:

1. **Simplicidade é a Regra**: Mantenha as soluções o mais simples possível (KISS). Evite abstrações complexas, padrões de design desnecessários ou over-engineering.
2. **Nomes Claros e Descritivos**: Use nomes significativos e fáceis de entender para variáveis, funções e classes, de forma que o código seja legível por si só.
3. **Responsabilidade Única (SRP)**: Funções e módulos devem fazer apenas uma coisa e fazê-la bem. Mantenha as funções pequenas e com um escopo bem definido.
4. **Evite Duplicação (DRY)**: Não repita lógicas sem necessidade. No entanto, prefira um pouco de duplicação a criar uma abstração equivocada.
5. **Código Autodocumentado**: Dê preferência a um código claro em vez de escrever longos comentários. Quando precisar comentar, explique o *porquê* de uma decisão, e não *o que* o código faz.
6. **Sem Otimizações Prematuras**: Concentre-se em fazer o código limpo e funcional primeiro. Só otimize caso encontre problemas reais de performance.
7. **Gerenciamento Mínimo de Dependências**: Evite adicionar bibliotecas externas pesadas ou desnecessárias. Use as ferramentas nativas e resolva os problemas de forma direta.
