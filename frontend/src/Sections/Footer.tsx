import './Footer.css';

import FooterProps from '../Props/FooterProps';

function Footer(props:FooterProps) {
  return (
    <footer className="footer">
        <div className="footer-nav">
            <a href={props.first.href} className="footer-nav-item">
              {props.first.text}
            </a>
            <a href={props.second.href} className="footer-nav-item">
              {props.second.text}
            </a>
            <a href={props.third.href} className="footer-nav-item">
              {props.third.text}
            </a>
            <a href={props.forth.href} className="footer-nav-item">
              {props.forth.text}
            </a>
        </div>
        <div className="footer-copyright">
            Copyright
        </div>
    </footer>
  );
}

export default Footer;
