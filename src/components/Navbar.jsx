import { Link } from 'react-router-dom';
// função de navegação do site
export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>Meu Portfólio</h2>
      <div style={styles.links}>
        <Link to="/" style={styles.link}>Início</Link>
        <Link to="/sobre" style={styles.link}>Sobre</Link>
        <Link to="/portfolio" style={styles.link}>Portfólio</Link>
      </div>
    </nav>
  );
}
// modificação de cores e posição 
const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px 30px',
    backgroundColor: '#0055a4',
    color: 'white',
    marginBottom: '20px'
  },
  logo: { margin: 0 },
  links: { display: 'flex', gap: '20px' },
  link: { color: 'white', textDecoration: 'none', fontWeight: 'bold' }
};