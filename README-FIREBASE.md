# Integração com Firebase - SRE Gurupi

## Configuração do Firebase

Este projeto está integrado com o Firebase para armazenar as mensagens do formulário de contato no Firestore.

### Configurações Atuais

- **Projeto**: curriculo-sre
- **Database**: Firestore
- **Coleção**: contatos

### Estrutura dos Dados

Cada mensagem enviada pelo formulário será salva na coleção "contatos" com os seguintes campos:

```javascript
{
    nome: "Nome completo do usuário",
    data: "Data selecionada",
    municipioOpcao: "sim" ou "nao",
    municipio: "Nome do município selecionado ou digitado",
    escola: "Nome da escola",
    telefone: "Telefone do usuário",
    email: "Email do usuário",
    area: "Área selecionada",
    mensagem: "Mensagem do usuário",
    timestamp: "Data e hora do envio"
}
```

### ⚠️ PROBLEMA IDENTIFICADO E SOLUÇÃO

**Problema**: O erro "Erro ao enviar mensagem" indica que as regras de segurança do Firestore estão bloqueando a escrita.

**Solução Implementada**: 
1. **Fallback Local**: Se o Firebase falhar, os dados são salvos no localStorage do navegador
2. **Página de Admin**: Criada página `admin.html` para visualizar dados salvos localmente
3. **Logs Detalhados**: Adicionados logs no console para debug

### 🔧 Como Resolver o Firebase

**PASSO 1**: Acesse o [Console do Firebase](https://console.firebase.google.com/project/curriculo-sre/firestore/rules)

**PASSO 2**: Vá em "Firestore Database" → "Regras"

**PASSO 3**: Substitua as regras atuais por:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /contatos/{document} {
      allow write: if true;  // Permite escrita para todos (para formulário público)
      allow read: if false;  // Não permite leitura pública
    }
  }
}
```

**PASSO 4**: Clique em "Publicar"

### 📊 Visualizar Dados (Fallback Local)

Se o Firebase não estiver funcionando, os dados são salvos localmente. Para visualizar:

1. Acesse: `http://localhost:8000/admin.html`
2. Veja todas as mensagens salvas localmente
3. Use o botão "Limpar Todos os Dados Locais" se necessário

### 🐛 Debug

Para verificar o que está acontecendo:

1. Abra o navegador
2. Pressione F12 (Console)
3. Preencha e envie o formulário
4. Verifique os logs no console para identificar o erro específico

### Como Testar

1. Abra a página `contato.html` no navegador
2. Preencha o formulário
3. Clique em "Enviar"
4. **Se funcionar**: Verifique no console do Firebase
5. **Se não funcionar**: Verifique em `admin.html` (dados salvos localmente)

### Arquivos Modificados

- ✅ `contato.html`: Adicionado SDK do Firebase + logs de debug
- ✅ `script.js`: Implementada lógica de envio + fallback local
- ✅ `firebase-config.js`: Arquivo de configuração do Firebase
- ✅ `admin.html`: Página de administração (novo)
- ✅ `success.html`: Atualizado para nova estrutura
- ✅ `styles.css`: Adicionados estilos para sucesso e admin
- ✅ `README-FIREBASE.md`: Documentação atualizada

### Troubleshooting

**Erro "Erro ao enviar mensagem"**:
1. ✅ Verifique as regras de segurança do Firestore (PASSO 1-4 acima)
2. ✅ Abra o console do navegador (F12) e verifique os logs
3. ✅ Confirme se a configuração do Firebase está correta
4. ✅ Verifique se o projeto "curriculo-sre" está ativo

**Dados não aparecem no Firebase**:
1. ✅ Verifique `admin.html` - os dados podem estar salvos localmente
2. ✅ Confirme se as regras de segurança permitem escrita
3. ✅ Verifique se há erros no console do navegador

### Status Atual

- 🔄 **Firebase**: Configurado, mas precisa das regras de segurança atualizadas
- ✅ **Fallback Local**: Funcionando - dados salvos no localStorage
- ✅ **Página Admin**: Criada para visualizar dados locais
- ✅ **Logs de Debug**: Implementados para identificar problemas 