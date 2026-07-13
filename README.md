# Front Challenge API

API para desafio tecnico de front-end (consumo de API + recursividade com parentId).

## Requisitos

- Node.js 18+

## Como rodar

```bash
npm install
npm run dev
```

API local:

- http://localhost:3000
- http://localhost:3000/api/categories?scenario=normal

## Endpoints

`GET /api/categories?scenario={normal|empty|invalid|error|slow}`

### Cenarios

- `normal`: lista valida com caso de item orfao (`parentId` inexistente)
- `empty`: retorna lista vazia
- `invalid`: retorna itens com problemas de estrutura
- `error`: retorna HTTP 500 simulado
- `slow`: retorna sucesso com atraso de 2 segundos

## Exemplo de resposta (normal)

```json
{
  "data": [
    { "id": 1, "parentId": null, "name": "Eletronicos" },
    { "id": 2, "parentId": 1, "name": "Computadores" },
    { "id": 3, "parentId": 2, "name": "Notebooks" }
  ],
  "meta": {
    "requestId": "abc123",
    "generatedAt": "2026-07-13T12:00:00.000Z"
  }
}
```

## Publicar no GitHub

1. Crie um repositorio novo no GitHub
2. Faça push deste projeto
3. Deploy rapido:
   - Render (Web Service)
   - Railway
   - Vercel (serverless com adaptacao)

Se voce quiser apenas mock de GET com GitHub puro, use My JSON Server (sem suporte para `error`/`slow` customizados).
