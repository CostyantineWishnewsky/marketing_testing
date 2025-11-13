import { Link } from "react-router-dom";

import './StatusSection.css'

import StatusSectionProps from "../Props/StatusSectionProps";



function StatusSection(props:StatusSectionProps) {
    return (
      <section className="status-section">
                <h2 className="status-section-title">
                    {props.title}
                </h2>
                <p className="status-section-subtitle">
                    {props.subTitle}
                </p>
                <Link className='status-section-button' to={props.hrefTo}>
                    {props.hrefText}
                </Link>
      </section>
    );
  }
  
  export default StatusSection;
  