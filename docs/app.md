#nome do aplicativo
Podcast Manager

###descrição
um app ao estilo netflix onde posso centralizar diferentes episodios podcasts sepaados por categoria

###dominio
Podcasts feitos em video

###Features
- listar os episodios podcasts em sessoes de categorias
  - [ saude, bodybuilder, mentalidade, humor]
- filtras episodios por nome de podcast

##como

###Feature:
listar os episodios podcasts em sessoes de categorias

###como vou implementar
vou retornar em uma api rest (json) o nome do podcast, nome do episodio, imagem de capa, link
get: retorna lista de episodios

response:
```js 
[
{
    podcastName: "flow",
    episode: "cbum - flow #319",
    videoId: "pQSuQmUfS30",
    cover: "https://i.ytimg.com/vi/pQSuQmUfS30/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=pQSuQmUfS30",
    category: ["saude", "esporte","bodybuilder"]
},
{
    podcastName: "flow",
    episode: "RUBENS BARRICHELLO - Flow #339",
    videoId: "4KDGTdiOV4I",
    cover: "https://i.ytimg.com/vi/4KDGTdiOV4I/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=4KDGTdiOV4I",
    category: ["esporte", "corrida"]
},
]

```