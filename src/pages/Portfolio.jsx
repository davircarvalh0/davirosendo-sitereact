import React from 'react';

import fotoSaude from '../assets/Captura de tela 2026-04-12 215148.png';
import fotoPets from '../assets/gpsportfolio.jpeg';
export default function Portfolio() {
  const projetos = [
    {
      id: 1,
      nome: "Sistema de otimização de serviços de saúde na RMR",
      disciplina: "CAD",
      descricao: "Aplicação em Python para otimizar a procura de um hospital público que atenda as necessidades do cliente",
      objetivo: "Otimizar o processo de procura de hospitais públicos.",
      github: "https://www.figma.com/make/DcVT4f6N5MSsn6XR1gEgdm/Sistema-de-Gestão-Clínica?p=f&fullscreen=1&preview-route=%2Flogin",
      imagem: fotoSaude,
    },
    {
      id: 2,
      nome: "Sistema de gestão de animais perdidos na cidade do Recife",
      disciplina: "EDOO",
      descricao: "Sistema de otimização de fluxo de atendimento dental.",
      objetivo: "Implementar estruturas de dados para busca rápida.",
      github: "https://github.com/davircarvalh0/petfinder-edoo",
      imagem: fotoPets,
    }
  ];

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', color: '#333' }}>
      <h1 style={{ borderBottom: '2px solid #0055a4', paddingBottom: '10px' }}>Portfólio</h1>
      
      <div style={{ marginTop: '20px' }}>
        {projetos.map(proj => (
          <div key={proj.id} style={{ marginBottom: '30px', paddingBottom: '20px', borderBottom: '1px solid #eee' }}>
            <h2 style={{ margin: '0 0 10px 0' }}>{proj.nome}</h2>
            
            <p style={{ margin: '5px 0' }}><strong>Disciplina:</strong> {proj.disciplina}</p>
            <p style={{ margin: '5px 0' }}><strong>Descrição:</strong> {proj.descricao}</p>
            <p style={{ margin: '5px 0' }}><strong>Objetivo:</strong> {proj.objetivo}</p>
            
            <div style={{ margin: '15px 0' }}>
              <img src={proj.imagem} alt={`Interface do ${proj.nome}`} style={{ maxWidth: '200px', display: 'block' }} />
            </div>

            <a 
              href={proj.github} 
              target="_blank" 
              rel="noopener noreferrer"
              style={{ color: '#0055a4', fontWeight: 'bold', textDecoration: 'none' }}
            >
              [ Acessar Repositório ]
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}