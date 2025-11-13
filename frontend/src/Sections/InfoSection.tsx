

import InfoSectionProps from '../Props/InfoSectionProps'

import './InfoSection.css';

// function InfoSection(title:string,textChunk1:string,textChunk2:string) {
function InfoSection(props:InfoSectionProps) {
  return (
    <section className="info-section">
      <div className="info-section-title">
          {props.title}
      </div>
      <div className="info-section-text">
        <p className="info-section-text-chunk">
          {props.textChunk1}
        </p>
        <p className="info-section-text-chunk">
          {props.textChunk2}
        </p>
      </div>
    </section>
  );
}

export default InfoSection;
