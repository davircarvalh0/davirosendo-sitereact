import React from 'react';

export default function Home() {
  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.name}>Davi Rosendo Carvalho</h1>
        <p style={styles.subtitle}>Estudante de Sistemas de Informação @ UFPE</p>
      </header>

      <section style={styles.section}>
        <h2>Apresentação</h2>
        <p>
          Estou no segundo período no Curso de Sistemas de Informação. Atualmente, 
          desejo me aperfeiçoar na programação em C++ e Python, além de desenvolver
          projetos e conhecer novos ramos na área de dados e desenvolvimento. 
        </p>
      </section>

      <section style={styles.section}>
        <h2>Interesses acadêmicos e profissionais</h2>
        <ul>
          <li>Programação em C++ e Python</li>
          <li>Tecnologia voltada para o espaço urbano e sociedade</li>
          <li>Mandarim básico (HSK2) e inglês intermediário</li>
          <li>Inteligência de dados em setores críticos</li>
        </ul>
      </section>

      <footer style={styles.footer}>
        <h2>Contato</h2>
        <p>Email: drc4@cin.ufpe.br</p>
        <p>
        <a 
        href="https://www.linkedin.com/in/davi-rosendo-b91a1b38a" 
        target="_blank" 
        rel="noopener noreferrer"
        style={{ color: '#0055a4', textDecoration: 'none', fontWeight: 'bold' }}
        >
        LinkedIn
        </a>
    </p>

    
    <p>
        <a 
        href="https://github.com/davircarvalh0" 
        target="_blank" 
        rel="noopener noreferrer"
        style={{ color: '#0055a4', textDecoration: 'none', fontWeight: 'bold' }}
        >
        GitHub
        </a>
    </p>
      </footer>
    </div>
  );
}

const styles = {
  container: {
    padding: '20px',
    maxWidth: '800px',
    margin: '0 auto',
    fontFamily: 'sans-serif',
    lineHeight: '1.6',
    color: '#333'
  },
  header: {
    borderBottom: '2px solid #4580ffd2',
    marginBottom: '20px',
    paddingBottom: '10px'
  },
  name: {
    margin: 0,
    color: '#000000d2'
  },
  subtitle: {
    fontSize: '1.2rem',
    color: '#515151'
  },
  section: {
    marginBottom: '30px'
  },
  footer: {
    marginTop: '40px',
    paddingTop: '20px',
    borderTop: '1px solid #eee'
  }
};