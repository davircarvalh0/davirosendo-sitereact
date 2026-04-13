import React from 'react';

export default function Sobre() {
  return (
    <div style={styles.container}>
      <h1 style={styles.pageTitle}>Sobre Mim</h1>

      <section style={styles.section}>
        <h2 style={styles.title}>Interesses em tecnologia</h2>
        <p style={styles.text}>
          Desde o começo da minha trajetória como estudante de computação, sempre tive como principal objetivo a utilização da tecnologia para resolução de problemas urbanos e inteligência de dados para otimização de espaços sociais.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.title}>Habilidades técnicas</h2>
        <ul style={styles.list}>
          <li><strong>Linguagens de Ppogramação:</strong> C++ e Python</li>
          <li><strong>Ferramentas utilizadas:</strong> Git, GitHub e versionamento semântico</li>
        </ul>
      </section>

      <section style={styles.section}>
        <h2 style={styles.title}>Além do código</h2>
        <p style={styles.text}>
          Além da programação, eu tenho bastante interesse no aprendizado de novas línguas. Atualmente, estou me preparando para o HSK4 (Certificado de proficiência de mandarim) e para o IELTS. Além disso, tenho bastante interesse em iniciativas sociais e culturais. 
        </p>
      </section>
    </div>
  );
}

const styles = {
  container: {
    padding: '20px',
    maxWidth: '800px',
    margin: '0 auto',
    fontFamily: 'sans-serif',
    color: '#333'
  },
  pageTitle: {
    fontSize: '2.5rem',
    borderBottom: '2px solid #000000d2',
    paddingBottom: '10px',
    marginBottom: '30px',
    color: '#333'
  },
  section: {
    marginBottom: '30px'
  },
  title: {
    fontSize: '1.5rem',
    color: '#000000d2',
    marginBottom: '10px'
  },
  text: {
    fontSize: '1.1rem',
    lineHeight: '1.6'
  },
  list: {
    fontSize: '1.1rem',
    lineHeight: '1.6',
    paddingLeft: '20px'
  }
};