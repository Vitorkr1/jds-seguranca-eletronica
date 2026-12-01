import { readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'vite';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
const server=await createServer({server:{middlewareMode:true,ws:false},appType:'custom'});
try {const {default:App}=await server.ssrLoadModule('/src/App.tsx');const {faqs}=await server.ssrLoadModule('/src/data/content.ts');let html=await readFile('dist/index.html','utf8');const faq=JSON.stringify({'@context':'https://schema.org','@type':'FAQPage',mainEntity:faqs.map(item=>({'@type':'Question',name:item.question,acceptedAnswer:{'@type':'Answer',text:item.answer}}))}).replace(/</g,'\\u003c');html=html.replace('__FAQ_JSON__',faq).replace('<!--app-html-->',renderToString(createElement(App)));await writeFile('dist/index.html',html);}finally{await server.close();}
